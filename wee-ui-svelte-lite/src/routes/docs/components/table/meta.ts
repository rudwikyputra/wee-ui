import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Table',
	slug: 'table',
	description:
		'A bordered table shell with a header row and hairline dividers that scrolls sideways on small screens.',
	category: 'display',
	tier: 'lite',
	registryItem: 'table',
	source: 'src/lib/components/ui/Table.svelte',
	importName: 'Table',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'caption',
			type: 'string',
			description: 'Describes the table for screen readers. It is visually hidden.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer border box.' },
		{ name: 'tableClass', type: 'string', description: 'Classes for the <table> element.' }
	],
	snippets: [
		{
			name: 'header',
			type: 'Snippet',
			description: 'Rows for <thead>, usually one <tr> of <th scope="col">.'
		},
		{ name: 'children', type: 'Snippet', description: 'Rows for <tbody>.' }
	],
	a11y: {
		aria: [
			'Uses native <table>, <thead> and <tbody>, so screen readers announce rows and columns.',
			'Give header cells scope="col" and set a caption so the table has a name.'
		],
		focus:
			'The scroll area is not focusable. Keep interactive controls inside cells so keyboard users can reach them.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground'],
	related: ['badge', 'card']
};
