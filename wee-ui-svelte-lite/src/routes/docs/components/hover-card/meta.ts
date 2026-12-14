import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'HoverCard',
	slug: 'hover-card',
	description: 'A card that previews a link or a person on hover, built on Bits UI Link Preview.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'hover-card',
	source: 'src/lib/components/ui/HoverCard.svelte',
	importName: 'HoverCard',
	bitsUi: 'https://bits-ui.com/docs/components/link-preview',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the card is shown. Bindable: use bind:open.'
		},
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			default: "'bottom'",
			description: 'Preferred side of the trigger. It flips when there is no room.'
		},
		{
			name: 'align',
			type: "'start' | 'center' | 'end'",
			default: "'center'",
			description: 'Alignment along the trigger.'
		},
		{
			name: 'sideOffset',
			type: 'number',
			default: '8',
			description: 'Gap to the trigger, in pixels.'
		},
		{
			name: 'openDelay',
			type: 'number',
			default: '500',
			description: 'Milliseconds before the card opens on hover.'
		},
		{
			name: 'closeDelay',
			type: 'number',
			default: '200',
			description: 'Milliseconds before the card closes after the pointer leaves.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the card, for example a width.'
		}
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ props }]>',
			required: true,
			description: 'The link that opens the card. Spread props on it, for example <a {...props}>.'
		},
		{ name: 'children', type: 'Snippet', description: 'Card content.' }
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the trigger and the card.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Focusing the link opens the card after the delay.' },
			{ keys: ['Esc'], description: 'Closes the card.' }
		],
		aria: [
			'The card is a visual preview only. Keep the same information reachable from the link itself.',
			'Use a real link as the trigger so keyboard and screen reader users can still follow it.'
		],
		focus: 'Focus stays on the link. The card does not trap focus.'
	},
	tokens: ['surface', 'border', 'foreground', 'muted-foreground'],
	related: ['tooltip', 'popover']
};
