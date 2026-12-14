import { readFile } from 'node:fs/promises';
import { compile_async } from 'mdsvex';
import { create_highlight, load_default_languages } from 'mdsvex/highlight';
import type { Plugin } from 'vite';

/**
 * Docs code imports for the /docs site.
 *
 * - `import example from './examples/Basic.svelte?example'` gives
 *   `{ component, code, html }`: the live component plus its own source, so the
 *   snippet on the page can never drift from the demo.
 * - `import source from '#lib/components/ui/Button.svelte?highlight'` gives
 *   `{ code, html }` only (used by the Manual install tab).
 *
 * `html` is highlighted at build time with the highlighter that ships with mdsvex,
 * so no highlighter runs in the browser.
 */

const QUERIES = ['example', 'highlight'] as const;
type CodeQuery = (typeof QUERIES)[number];
const PREFIX = '\0wee-docs-code:';
// The id must not end in .svelte, or vite-plugin-svelte would try to compile it.
const SUFFIX = '.docs-code.js';

let highlightConfig: ReturnType<typeof create_highlight> | undefined;

async function getHighlightConfig() {
	highlightConfig ??= create_highlight({ languages: await load_default_languages() });
	return highlightConfig;
}

function languageOf(file: string): string {
	const ext = file.split('.').pop() ?? '';
	if (ext === 'ts') return 'typescript';
	if (ext === 'js') return 'javascript';
	return ext;
}

/**
 * Highlights code into HTML. Only used on files in this repository; the highlighter escapes
 * <, > and & (and braces), so the output is safe to render with `{@html}`.
 */
export async function highlightCode(code: string, lang: string): Promise<string> {
	const longestFence = Math.max(2, ...(code.match(/`+/g) ?? []).map((run) => run.length));
	const fence = '`'.repeat(longestFence + 1);
	const result = await compile_async(`${fence}${lang}\n${code}\n${fence}\n`, {
		highlight: await getHighlightConfig()
	});
	return result.code.trim();
}

function splitQuery(id: string): { path: string; query: CodeQuery } | null {
	for (const query of QUERIES) {
		const suffix = `?${query}`;
		if (id.endsWith(suffix)) return { path: id.slice(0, -suffix.length), query };
	}
	return null;
}

const WEE_UI_IMPORT_RE =
	/^([ \t]*)import\s+(?:(type)\s+)?(?:([A-Za-z_$][\w$]*)(?:\s*,\s*\{([^;{}'"]*?)\})?|\{([^;{}'"]*?)\})\s*from\s*['"]#lib(?:\/([^'"?]+))?['"]\s*;?[ \t]*(\r?\n)?/gm;

const WEE_UI_EXPORT_PATH_RE =
	/^(?:components\/(?:ui|blocks|layout)\/|utils\/|stores\/|index(?:\.[jt]s)?$)/;

function formatImportStatement(
	indent: string,
	valueSpecifiers: string[],
	typeSpecifiers: string[]
): string {
	if (valueSpecifiers.length === 0) {
		const single = `${indent}import type { ${typeSpecifiers.join(', ')} } from 'wee-ui';`;
		if (single.length <= 100) return single;
		return `${indent}import type {\n${typeSpecifiers.map((s) => `${indent}\t${s}`).join(',\n')}\n${indent}} from 'wee-ui';`;
	}

	const specifiers = [...valueSpecifiers, ...typeSpecifiers.map((s) => `type ${s}`)];
	const single = `${indent}import { ${specifiers.join(', ')} } from 'wee-ui';`;
	if (single.length <= 100) return single;
	return `${indent}import {\n${specifiers.map((s) => `${indent}\t${s}`).join(',\n')}\n${indent}} from 'wee-ui';`;
}

/**
 * Rewrites internal `#lib/...` component, util, and store imports in `?example`
 * sources into grouped `import { ... } from 'wee-ui';` statements so users can
 * copy-paste examples directly into an app using `wee-ui`.
 */
export function transformExampleCode(source: string): string {
	const valueSpecifiers: string[] = [];
	const typeSpecifiers: string[] = [];
	const seenValues = new Set<string>();
	const seenTypes = new Set<string>();

	const addValue = (spec: string) => {
		if (!seenValues.has(spec)) {
			seenValues.add(spec);
			valueSpecifiers.push(spec);
		}
	};

	const addType = (spec: string) => {
		if (!seenTypes.has(spec)) {
			seenTypes.add(spec);
			typeSpecifiers.push(spec);
		}
	};

	const placeholder = '\0WEE_UI_GROUPED_IMPORT\0';
	let firstIndent = '';
	let firstEol = '';
	let replacedFirst = false;

	const transformed = source.replace(
		WEE_UI_IMPORT_RE,
		(
			fullMatch,
			indent: string,
			typeKw: string | undefined,
			defaultName: string | undefined,
			defaultNamedBlock: string | undefined,
			namedBlock: string | undefined,
			subpath: string | undefined,
			eol: string | undefined
		) => {
			if (subpath !== undefined && !WEE_UI_EXPORT_PATH_RE.test(subpath)) {
				return fullMatch;
			}

			const isTypeOnly = Boolean(typeKw);
			if (defaultName) {
				if (isTypeOnly) addType(defaultName);
				else addValue(defaultName);
			}

			const rawNamed = defaultNamedBlock ?? namedBlock;
			if (rawNamed) {
				for (const rawItem of rawNamed.split(',')) {
					const item = rawItem.trim();
					if (!item) continue;
					if (isTypeOnly) {
						addType(item.replace(/^type\s+/, ''));
					} else if (/^type\s+/.test(item)) {
						addType(item.replace(/^type\s+/, ''));
					} else {
						addValue(item);
					}
				}
			}

			if (!replacedFirst) {
				replacedFirst = true;
				firstIndent = indent;
				firstEol = eol ?? '';
				return `${placeholder}${firstEol}`;
			}
			return '';
		}
	);

	const withGroupedImport = replacedFirst
		? transformed.replace(
				placeholder,
				formatImportStatement(firstIndent, valueSpecifiers, typeSpecifiers)
			)
		: transformed;

	// Fallback for any remaining `#lib/` references (e.g. `?highlight` queries).
	return withGroupedImport.replace(/(['"])#lib\//g, '$1$$lib/');
}

export function docsCode(): Plugin {
	return {
		name: 'wee-docs-code',
		enforce: 'pre',
		async resolveId(source, importer) {
			const parsed = splitQuery(source);
			if (!parsed) return null;
			const resolved = await this.resolve(parsed.path, importer, { skipSelf: true });
			if (!resolved) return null;
			return `${PREFIX}${parsed.query}:${resolved.id}${SUFFIX}`;
		},
		async load(id) {
			if (!id.startsWith(PREFIX) || !id.endsWith(SUFFIX)) return null;
			const rest = id.slice(PREFIX.length, -SUFFIX.length);
			const separator = rest.indexOf(':');
			const query = rest.slice(0, separator);
			const file = rest.slice(separator + 1);
			this.addWatchFile(file);

			const source = (await readFile(file, 'utf8')).trimEnd();
			const code = query === 'example' ? transformExampleCode(source) : source;
			const html = await highlightCode(code, languageOf(file));
			const data = `code: ${JSON.stringify(code)}, html: ${JSON.stringify(html)}`;

			if (query === 'example') {
				return `import component from ${JSON.stringify(file)};\nexport default { component, ${data} };\n`;
			}
			return `export default { ${data} };\n`;
		}
	};
}
