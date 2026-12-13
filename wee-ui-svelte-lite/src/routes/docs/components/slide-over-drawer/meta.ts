import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'SlideOverDrawer',
	slug: 'slide-over-drawer',
	description: 'A panel that slides in from the edge, for details, filters and quick edits.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'slide-over-drawer',
	source: 'src/lib/components/ui/SlideOverDrawer.svelte',
	importName: 'SlideOverDrawer',
	bitsUi: 'https://bits-ui.com/docs/components/dialog',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the drawer is shown. Bindable: use bind:open.'
		},
		{
			name: 'title',
			type: 'string',
			required: true,
			description: 'Heading, also the accessible name.'
		},
		{ name: 'description', type: 'string', description: 'Short text under the title.' },
		{
			name: 'side',
			type: "'right' | 'left'",
			default: "'right'",
			description: 'Edge the drawer slides in from.'
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			description: 'Maximum width. On small screens the drawer takes the full width.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes for the panel.' }
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Body. Scrolls when it is taller than the screen.'
		},
		{ name: 'footer', type: 'Snippet', description: 'Sticky actions at the bottom.' }
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the overlay and panel.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Esc'], description: 'Closes the drawer.' },
			{ keys: ['Tab'], description: 'Moves focus to the next element inside the drawer.' },
			{
				keys: ['Shift', 'Tab'],
				description: 'Moves focus to the previous element inside the drawer.'
			}
		],
		aria: [
			'Built on Bits UI Dialog: the panel has role dialog and aria-modal, labelled by the title.',
			'The close button is labelled "Close drawer".',
			'There is no trigger snippet: open it from your own button and bind open.'
		],
		focus:
			'Focus moves into the drawer when it opens, stays inside while it is open and goes back to the element that opened it.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground'],
	related: ['dialog']
};
