import { componentMetas, docsSections } from './nav.ts';
import { componentCategories } from './types.ts';

export type DocsSearchKind = 'guide' | 'component' | 'block';

export type DocsSearchRecord = {
	id: string;
	title: string;
	description?: string;
	href: string;
	group: string;
	badge?: string;
	kind: DocsSearchKind;
	keywords: string[];
};

function categoryLabelOf(id: string): string {
	return componentCategories.find((cat) => cat.id === id)?.label ?? id;
}

/**
 * Build-time search index compiled from docs navigation and component `meta.ts` files.
 * Includes prop names, snippet names, and theme tokens as searchable keywords.
 */
export const docsSearchIndex: DocsSearchRecord[] = (() => {
	const records: DocsSearchRecord[] = [];

	for (const section of docsSections) {
		if (section.label === 'Components') continue;

		for (const group of section.groups) {
			for (const item of group.items) {
				if (item.disabled) continue;
				records.push({
					id: item.href,
					title: item.title,
					description: item.description,
					href: item.href,
					group: section.label,
					badge: item.badge,
					kind: section.label === 'Blocks' ? 'block' : 'guide',
					keywords: [section.label, item.title, item.href]
				});
			}
		}
	}

	records.push({
		id: '/docs/components',
		title: 'All Components',
		description: 'Browse every Wee UI Lite component grouped by category',
		href: '/docs/components',
		group: 'Getting Started',
		kind: 'guide',
		keywords: ['components', 'catalog', 'index', 'all']
	});

	for (const meta of componentMetas) {
		const categoryLabel = categoryLabelOf(meta.category);
		const propNames = meta.props.map((prop) => prop.name).filter((name) => !name.startsWith('...'));
		const snippetNames = (meta.snippets ?? []).map((snippet) => snippet.name);
		const href = `/docs/components/${meta.slug}`;

		records.push({
			id: href,
			title: meta.title,
			description: meta.description,
			href,
			group: 'Components',
			badge: categoryLabel,
			kind: 'component',
			keywords: [
				meta.slug,
				meta.registryItem,
				meta.category,
				categoryLabel,
				meta.tier,
				...propNames,
				...snippetNames,
				...meta.tokens
			]
		});
	}

	return records;
})();
