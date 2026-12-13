import {
	componentCategories,
	type ComponentMeta,
	type DocsLink,
	type DocsNavGroup
} from './types.ts';

/**
 * Every component page registers itself: this glob picks up
 * src/routes/docs/components/<slug>/meta.ts, so adding a page never edits this file.
 */
const metaModules = import.meta.glob<ComponentMeta>('/src/routes/docs/components/*/meta.ts', {
	eager: true,
	import: 'meta'
});

export const componentMetas: ComponentMeta[] = Object.values(metaModules).sort((a, b) =>
	a.title.localeCompare(b.title)
);

export function findComponentMeta(slug: string): ComponentMeta | undefined {
	return componentMetas.find((meta) => meta.slug === slug);
}

export const gettingStarted: DocsLink[] = [
	{
		title: 'Introduction',
		href: '/docs',
		description: 'What Wee UI is and how Lite and Pro differ'
	},
	{
		title: 'Installation',
		href: '/docs/installation',
		description: 'Add Wee UI to a SvelteKit project with jsrepo or by hand'
	},
	{
		title: 'jsrepo and registry',
		href: '/docs/registry',
		description: 'Add, update and list items, and where the files land'
	}
];

export const componentGroups: DocsNavGroup[] = componentCategories
	.map((category) => ({
		label: category.label,
		items: componentMetas
			.filter((meta) => meta.category === category.id)
			.map((meta) => ({
				title: meta.title,
				href: `/docs/components/${meta.slug}`,
				description: meta.description,
				badge: meta.tier === 'pro' ? 'Pro' : undefined
			}))
	}))
	.filter((group) => group.items.length > 0);

export const blockLinks: DocsLink[] = [
	{
		title: 'Dashboard demo',
		href: '/',
		description: 'KPI sparklines, revenue chart, activity timeline, transactions and Cmd+K'
	},
	{
		title: 'Simple Login',
		href: '/login',
		description: 'Centered and split login page block with client-side validation'
	}
];

export const proLinks: DocsLink[] = [
	{ title: 'DataTable Pro', href: '/docs/pro', badge: 'Soon', disabled: true },
	{ title: 'Page templates', href: '/docs/pro', badge: 'Soon', disabled: true }
];

/** Sidebar sections in order. Components are grouped by category. */
export const docsSections: { label: string; groups: DocsNavGroup[] }[] = [
	{ label: 'Getting Started', groups: [{ label: '', items: gettingStarted }] },
	{ label: 'Components', groups: componentGroups },
	{ label: 'Blocks', groups: [{ label: '', items: blockLinks }] },
	{ label: 'Pro', groups: [{ label: '', items: proLinks }] }
];

/** Pages in reading order, for the previous and next buttons. */
export const readingOrder: DocsLink[] = [
	...gettingStarted,
	{ title: 'Components', href: '/docs/components' },
	...componentGroups.flatMap((group) => group.items)
];

export function neighbours(path: string): { prev?: DocsLink; next?: DocsLink } {
	const clean = path.replace(/\/$/, '') || '/';
	const index = readingOrder.findIndex((link) => link.href === clean);
	if (index === -1) return {};
	return { prev: readingOrder[index - 1], next: readingOrder[index + 1] };
}
