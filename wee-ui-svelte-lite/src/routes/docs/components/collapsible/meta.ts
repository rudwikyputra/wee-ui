import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Collapsible',
	slug: 'collapsible',
	description: 'One area that opens and closes from a trigger button.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'collapsible',
	source: 'src/lib/components/ui/Collapsible.svelte',
	importName: 'Collapsible',
	bitsUi: 'https://bits-ui.com/docs/components/collapsible',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the content is shown. Bindable: use bind:open.'
		},
		{
			name: 'label',
			type: 'string',
			default: "'Toggle'",
			description: 'Text on the trigger. Ignored when the trigger snippet is set.'
		},
		{
			name: 'icon',
			type: 'boolean',
			default: 'false',
			description: 'Shows a chevron on the trigger that turns when open.'
		},
		{ name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the trigger.' },
		{ name: 'triggerClass', type: 'string', description: 'Classes for the trigger button.' },
		{ name: 'contentClass', type: 'string', description: 'Classes for the content wrapper.' },
		{ name: 'class', type: 'string', description: 'Classes for the root.' }
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ open: boolean }]>',
			description: 'Custom trigger content. It sits inside the button, so keep it non-interactive.'
		},
		{ name: 'children', type: 'Snippet', description: 'The content that opens and closes.' }
	],
	events: [
		{
			name: 'onOpenChange',
			type: '(open: boolean) => void',
			description: 'Called when the content opens or closes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'On the root, trigger and content.'
		},
		{ name: 'data-disabled', type: "''", description: 'On the root and trigger when disabled.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Space'], description: 'Opens or closes the content.' },
			{ keys: ['Enter'], description: 'Opens or closes the content.' }
		],
		aria: [
			'The trigger is a button with aria-expanded and aria-controls pointing at the content.',
			'Closed content is removed from the page, so screen readers skip it.'
		],
		focus: 'Focus stays on the trigger. The content follows it in the Tab order when open.'
	},
	tokens: ['surface-subtle', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['accordion', 'card']
};
