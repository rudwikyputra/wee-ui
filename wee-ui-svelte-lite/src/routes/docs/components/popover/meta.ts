import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Popover',
	slug: 'popover',
	description: 'Floating content anchored to a trigger, built on Bits UI Popover.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'popover',
	source: 'src/lib/components/ui/Popover.svelte',
	importName: 'Popover',
	bitsUi: 'https://bits-ui.com/docs/components/popover',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the popover is shown. Bindable: use bind:open.'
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
			description: 'Gap between the trigger and the panel, in pixels.'
		},
		{
			name: 'arrow',
			type: 'boolean',
			default: 'false',
			description: 'Shows an arrow pointing at the trigger.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Accessible name for the panel. Use it when the panel has no visible heading.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the panel, for example a width.'
		}
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ props }]>',
			required: true,
			description:
				'The element that opens the popover. Spread props on it, for example <Button {...props}>.'
		},
		{ name: 'children', type: 'Snippet', description: 'Panel content.' }
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the trigger and the panel.'
		},
		{
			name: 'data-side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			description: 'The side the panel ended up on after flipping.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Enter'], description: 'Opens or closes the popover when the trigger has focus.' },
			{ keys: ['Space'], description: 'Opens or closes the popover when the trigger has focus.' },
			{ keys: ['Tab'], description: 'Moves focus to the next element inside the popover.' },
			{ keys: ['Esc'], description: 'Closes the popover and returns focus to the trigger.' }
		],
		aria: [
			'The trigger has aria-haspopup="dialog", aria-expanded and aria-controls pointing at the panel.',
			'The panel has role dialog. Give it a name with label or a heading inside.'
		],
		focus:
			'Focus moves into the panel when it opens and stays there while it is open. Clicking outside or pressing Esc closes it and returns focus to the trigger.'
	},
	tokens: ['surface', 'border', 'foreground', 'muted-foreground'],
	related: ['dialog', 'button']
};
