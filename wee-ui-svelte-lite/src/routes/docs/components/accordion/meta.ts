import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Accordion',
	slug: 'accordion',
	description: 'Stacked sections that open and close, one at a time or several at once.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'accordion',
	source: 'src/lib/components/ui/Accordion.svelte',
	importName: 'Accordion',
	bitsUi: 'https://bits-ui.com/docs/components/accordion',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'items',
			type: 'AccordionItem[]',
			required: true,
			description: 'The sections: { value, title, content?, disabled? }.'
		},
		{
			name: 'type',
			type: "'single' | 'multiple'",
			default: "'single'",
			description: 'Single keeps at most one section open. Multiple lets several stay open.'
		},
		{
			name: 'value',
			type: 'string | string[]',
			default: "'' or []",
			description:
				'Open section(s): a string for single, an array for multiple. Bindable: use bind:value.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Disables every section. Use item.disabled for one section.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the root.' }
	],
	snippets: [
		{
			name: 'content',
			type: 'Snippet<[AccordionItem]>',
			description: 'Custom body for each section. Without it, item.content is shown as text.'
		}
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: string | string[]) => void',
			description: 'Called when a section opens or closes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'On each item, trigger and content.'
		},
		{ name: 'data-disabled', type: "''", description: 'On a disabled item and its trigger.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Space'], description: 'Opens or closes the focused section.' },
			{ keys: ['Enter'], description: 'Opens or closes the focused section.' },
			{ keys: ['Tab'], description: 'Moves to the next trigger or focusable element.' },
			{ keys: ['↓'], description: 'Moves focus to the next trigger.' },
			{ keys: ['↑'], description: 'Moves focus to the previous trigger.' },
			{ keys: ['Home'], description: 'Moves focus to the first trigger.' },
			{ keys: ['End'], description: 'Moves focus to the last trigger.' }
		],
		aria: [
			'Each title is a button inside a level 3 heading, with aria-expanded and aria-controls.',
			'Each body has role region, labelled by its trigger.',
			'Disabled sections get aria-disabled and are skipped by the arrow keys.'
		],
		focus: 'Focus stays on the trigger when a section opens. The body is reached with Tab.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['collapsible', 'tabs', 'card']
};
