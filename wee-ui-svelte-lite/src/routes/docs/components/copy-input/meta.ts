import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Copy Input',
	slug: 'copy-input',
	description:
		'A read-only input or code field with a one-click copy button and visual confirmation.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'copy-input',
	source: 'src/lib/components/ui/CopyInput.svelte',
	importName: 'CopyInput',
	dependencies: ['clsx', 'tailwind-merge', 'lucide-svelte'],
	registryDependencies: ['cn'],
	props: [
		{ name: 'value', type: 'string', default: "''", description: 'The text to display and copy.' },
		{ name: 'label', type: 'string', description: 'Visible label linked to the input.' },
		{ name: 'hint', type: 'string', description: 'Help text below the field.' },
		{
			name: 'id',
			type: 'string',
			description: 'Field id. A unique one is generated when omitted.'
		},
		{
			name: 'mono',
			type: 'boolean',
			default: 'true',
			description: 'Uses monospace font styling for keys, tokens, and URLs.'
		},
		{
			name: 'copiedDuration',
			type: 'number',
			default: '2000',
			description: 'Milliseconds before the "Copied!" state resets.'
		},
		{
			name: 'onCopy',
			type: '(value: string) => void',
			description: 'Called after the value is copied to the clipboard.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer wrapper.' },
		{ name: 'inputClass', type: 'string', description: 'Classes for the <input> element.' },
		{
			name: '...rest',
			type: 'HTMLInputAttributes',
			description: 'Passed to the <input> element.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus between the read-only field and the copy button.'
			},
			{ keys: ['Enter', 'Space'], description: 'Copies the value when the copy button is focused.' }
		],
		aria: [
			'The label is a real <label for> linked to the read-only input.',
			'The copy button updates its aria-label between "Copy to clipboard" and "Copied!".'
		],
		focus: 'The field wrapper shows a 2px ring when either the input or button has focus.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-mint'
	],
	related: ['input', 'code-block']
};
