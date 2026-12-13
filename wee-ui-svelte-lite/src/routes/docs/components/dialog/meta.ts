import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Dialog',
	slug: 'dialog',
	description: 'A modal window that traps focus, built on Bits UI Dialog.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'dialog',
	source: 'src/lib/components/ui/Dialog.svelte',
	importName: 'Dialog',
	bitsUi: 'https://bits-ui.com/docs/components/dialog',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the dialog is shown. Bindable: use bind:open.'
		},
		{
			name: 'title',
			type: 'string',
			required: true,
			description: 'Heading, also the accessible name.'
		},
		{ name: 'description', type: 'string', description: 'Short text under the title.' },
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg'",
			default: "'md'",
			description: 'Maximum width.'
		},
		{
			name: 'hideHeader',
			type: 'boolean',
			default: 'false',
			description:
				'Hides the header. The title and description stay for screen readers; the close button is removed, so give the body or footer a way to close.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes for the panel.' }
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet',
			description:
				'Content of the built-in button that opens the dialog. Use plain content, not a Button. For a styled button, bind open instead.'
		},
		{ name: 'children', type: 'Snippet', description: 'Body.' },
		{ name: 'footer', type: 'Snippet', description: 'Actions, right-aligned under a divider.' }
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
			{ keys: ['Esc'], description: 'Closes the dialog.' },
			{ keys: ['Tab'], description: 'Moves focus to the next element inside the dialog.' },
			{
				keys: ['Shift', 'Tab'],
				description: 'Moves focus to the previous element inside the dialog.'
			}
		],
		aria: [
			'The panel has role dialog and aria-modal, labelled by the title and described by the description.',
			'The close button is labelled "Close dialog".'
		],
		focus:
			'Focus moves into the dialog when it opens, stays inside while it is open and goes back to the trigger when it closes.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground'],
	related: ['slide-over-drawer', 'button']
};
