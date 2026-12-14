import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Textarea',
	slug: 'textarea',
	description:
		'A multi-line text field with label, hint and error text, auto-resize, and a live character counter.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'textarea',
	source: 'src/lib/components/ui/Textarea.svelte',
	importName: 'Textarea',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'The text. Bindable: use bind:value.'
		},
		{ name: 'label', type: 'string', description: 'Visible label, linked to the field.' },
		{ name: 'hint', type: 'string', description: 'Help text under the field.' },
		{
			name: 'error',
			type: 'string',
			description: 'Error text. Turns the border coral and replaces the hint.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Field id. A unique one is generated when you leave it out.'
		},
		{
			name: 'rows',
			type: 'number',
			default: '3',
			description: 'Initial visible line count.'
		},
		{
			name: 'autoResize',
			type: 'boolean',
			default: 'false',
			description: 'Grows vertically to fit the text and disables the manual resize handle.'
		},
		{
			name: 'maxlength',
			type: 'number',
			description: 'Maximum character length enforced by the browser and shown in the counter.'
		},
		{
			name: 'showCount',
			type: 'boolean',
			default: 'false',
			description: 'Shows the live character count in the footer row.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Fades the field and prevents editing.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the wrapper.' },
		{
			name: 'textareaClass',
			type: 'string',
			description: 'Classes for the <textarea> itself.'
		},
		{
			name: '...rest',
			type: 'HTMLTextareaAttributes',
			description: 'Passed to the <textarea>: placeholder, name, readonly, required and so on.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus into and out of the field.' },
			{ keys: ['Enter'], description: 'Inserts a newline inside the textarea.' }
		],
		aria: [
			'The label is a real <label for>, so clicking it focuses the field.',
			'With an error, the field gets aria-invalid and aria-describedby points to the error text.',
			'Without an error, aria-describedby points to the hint and character counter when shown.',
			'A field without a visible label needs an aria-label.'
		],
		focus: 'The textarea shows a 2px ring while focused.'
	},
	tokens: ['surface', 'border', 'foreground', 'muted-foreground', 'primary', 'pop-coral'],
	related: ['input', 'label', 'field']
};
