import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Tabs',
	slug: 'tabs',
	description: 'Segmented pill tabs that switch between panels, built on Bits UI Tabs.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'tabs',
	source: 'src/lib/components/ui/Tabs.svelte',
	importName: 'Tabs',
	bitsUi: 'https://bits-ui.com/docs/components/tabs',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'items',
			type: 'TabItem[]',
			required: true,
			description: 'The tabs: { value, label, badge?, disabled? }.'
		},
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'The active tab. Bindable: use bind:value.'
		},
		{ name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Tab height.' },
		{ name: 'listClass', type: 'string', description: 'Classes for the pill row.' },
		{ name: 'class', type: 'string', description: 'Classes for the root.' }
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Panels. Use Tabs.Content from bits-ui with a matching value.'
		}
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: string) => void',
			description: 'Called when the active tab changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'active' | 'inactive'",
			description: 'On each tab trigger and panel.'
		},
		{ name: 'data-disabled', type: "''", description: 'On a disabled tab trigger.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus to the active tab, then into its panel.' },
			{ keys: ['←'], description: 'Moves to the previous tab.' },
			{ keys: ['→'], description: 'Moves to the next tab.' },
			{ keys: ['Home'], description: 'Moves to the first tab.' },
			{ keys: ['End'], description: 'Moves to the last tab.' }
		],
		aria: [
			'Bits UI sets role tablist, tab and tabpanel, with aria-selected and aria-controls.',
			'Disabled tabs are skipped by the arrow keys.'
		],
		focus: 'Arrow keys move focus and activate the tab. Only the active tab is in the Tab order.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['card']
};
