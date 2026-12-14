import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'AlertDialog',
	slug: 'alert-dialog',
	description:
		'A modal confirmation dialog that traps focus on critical actions, built on Bits UI Alert Dialog.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'alert-dialog',
	source: 'src/lib/components/ui/AlertDialog.svelte',
	importName: 'AlertDialog',
	bitsUi: 'https://bits-ui.com/docs/components/alert-dialog',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the alert dialog is shown. Bindable: use bind:open.'
		},
		{
			name: 'title',
			type: 'string',
			required: true,
			description: 'Heading, also the accessible name.'
		},
		{
			name: 'description',
			type: 'string',
			description: 'Short text under the title explaining the consequence.'
		},
		{
			name: 'variant',
			type: "'default' | 'destructive'",
			default: "'default'",
			description: 'Visual emphasis for the confirm button and optional icon badge.'
		},
		{
			name: 'confirmLabel',
			type: 'string',
			default: "'Confirm'",
			description: 'Label of the confirm button.'
		},
		{
			name: 'cancelLabel',
			type: 'string',
			default: "'Cancel'",
			description: 'Label of the cancel button.'
		},
		{
			name: 'loading',
			type: 'boolean',
			default: 'false',
			description:
				'Shows a spinner in the confirm button and disables both actions. Set automatically while an async onConfirm promise runs.'
		},
		{
			name: 'onConfirm',
			type: '() => void | Promise<void>',
			description:
				'Runs when the user confirms. Returning a Promise keeps the dialog open until it resolves.'
		},
		{
			name: 'onCancel',
			type: '() => void',
			description: 'Runs when the user dismisses via the cancel button or Esc.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes for the panel.' }
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ props }]>',
			description:
				'Optional element that opens the dialog. Spread props on it, for example <Button {...props}>, or bind open instead.'
		},
		{
			name: 'icon',
			type: 'Snippet',
			description: 'Optional icon shown in a tinted badge beside the title.'
		},
		{
			name: 'children',
			type: 'Snippet',
			description: 'Optional body between the header and actions.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the trigger, overlay and panel.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Enter'], description: 'Activates the focused cancel or confirm button.' },
			{ keys: ['Space'], description: 'Activates the focused cancel or confirm button.' },
			{ keys: ['Tab'], description: 'Moves focus to the next element inside the dialog.' },
			{
				keys: ['Shift', 'Tab'],
				description: 'Moves focus to the previous element inside the dialog.'
			},
			{ keys: ['Esc'], description: 'Closes the dialog unless an async confirmation is running.' }
		],
		aria: [
			'The panel has role alertdialog and aria-modal, labelled by the title and described by the description.',
			'Clicking the backdrop does not dismiss the dialog, so users must choose Cancel, Confirm or press Esc.'
		],
		focus:
			'Initial focus lands on the Cancel button to help prevent accidental confirmation, stays trapped inside while open and returns to the trigger on close.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'primary-foreground',
		'pop-coral'
	],
	related: ['dialog', 'popover', 'button']
};
