import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Input',
	slug: 'input',
	description: 'A text field with label, hint and error text, and slots for icons on either side.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'input',
	source: 'src/lib/components/ui/Input.svelte',
	importName: 'Input',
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
		{ name: 'class', type: 'string', description: 'Classes for the wrapper.' },
		{ name: 'inputClass', type: 'string', description: 'Classes for the <input> itself.' },
		{
			name: '...rest',
			type: 'HTMLInputAttributes',
			description: 'Passed to the <input>: type, placeholder, name, disabled, required and so on.'
		}
	],
	snippets: [
		{ name: 'leading', type: 'Snippet', description: 'Content before the text, usually an icon.' },
		{
			name: 'trailing',
			type: 'Snippet',
			description: 'Content after the text, such as a unit or a shortcut hint.'
		}
	],
	a11y: {
		keyboard: [{ keys: ['Tab'], description: 'Moves focus into and out of the field.' }],
		aria: [
			'The label is a real <label for>, so clicking it focuses the field.',
			'With an error, the field gets aria-invalid and aria-describedby points to the error text.',
			'Without an error, aria-describedby points to the hint.',
			'A field without a visible label needs an aria-label.'
		],
		focus: 'The whole field shows a 2px ring while the input has focus.'
	},
	tokens: ['surface', 'border', 'foreground', 'muted-foreground', 'primary', 'pop-coral'],
	related: ['button']
};
