import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Tooltip',
	slug: 'tooltip',
	description: 'A short label that shows on hover or focus, built on Bits UI Tooltip.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'tooltip',
	source: 'src/lib/components/ui/Tooltip.svelte',
	importName: 'Tooltip',
	bitsUi: 'https://bits-ui.com/docs/components/tooltip',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'text',
			type: 'string',
			description: 'Tooltip text. Use the content snippet for more.'
		},
		{
			name: 'shortcut',
			type: 'string[]',
			description: "Keys shown after the text, for example ['⌘', 'K']."
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the tooltip is shown. Bindable: use bind:open.'
		},
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			default: "'top'",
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
			default: '6',
			description: 'Gap to the trigger, in pixels.'
		},
		{
			name: 'delay',
			type: 'number',
			default: '300',
			description: 'Milliseconds the pointer rests on the trigger before the tooltip shows.'
		},
		{ name: 'arrow', type: 'boolean', default: 'false', description: 'Shows an arrow.' },
		{ name: 'class', type: 'string', description: 'Extra classes for the tooltip.' }
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ props }]>',
			required: true,
			description:
				'The element the tooltip describes. Spread props on it, for example <Button {...props}>.'
		},
		{ name: 'content', type: 'Snippet', description: 'Replaces text with your own content.' }
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'closed' | 'delayed-open' | 'instant-open'",
			description: 'Set by Bits UI on the trigger and the tooltip.'
		},
		{
			name: 'data-side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			description: 'The side the tooltip ended up on after flipping.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Focusing the trigger shows the tooltip.' },
			{ keys: ['Esc'], description: 'Hides the tooltip.' }
		],
		aria: [
			'The tooltip has role tooltip and the trigger points at it with aria-describedby while it is shown.',
			'A tooltip only describes. Icon-only buttons still need their own aria-label.'
		],
		focus:
			'Focus stays on the trigger. The tooltip never takes focus, so do not put links or buttons in it.'
	},
	tokens: ['foreground', 'background'],
	related: ['hover-card', 'popover', 'kbd']
};
