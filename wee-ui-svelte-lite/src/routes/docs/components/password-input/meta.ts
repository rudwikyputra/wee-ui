import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Password Input',
	slug: 'password-input',
	description: 'A password field with show/hide visibility toggle and an optional strength meter.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'password-input',
	source: 'src/lib/components/ui/PasswordInput.svelte',
	importName: 'PasswordInput',
	dependencies: ['clsx', 'tailwind-merge', 'lucide-svelte'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'Password value. Bindable: use bind:value.'
		},
		{ name: 'label', type: 'string', description: 'Visible label linked to the input.' },
		{ name: 'hint', type: 'string', description: 'Help text below the field.' },
		{
			name: 'error',
			type: 'string',
			description: 'Error text. Turns the border coral and replaces the hint.'
		},
		{
			name: 'showStrength',
			type: 'boolean',
			default: 'false',
			description: 'Displays a 4-segment password strength meter bar and label.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Field id. A unique one is generated when omitted.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer wrapper.' },
		{ name: 'inputClass', type: 'string', description: 'Classes for the <input> element.' },
		{
			name: '...rest',
			type: 'HTMLInputAttributes',
			description: 'Passed to the <input>: placeholder, autocomplete, disabled, required and so on.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus between the password input and the visibility toggle button.'
			},
			{
				keys: ['Enter', 'Space'],
				description: 'Toggles password visibility when the eye button is focused.'
			}
		],
		aria: [
			'The label is a real <label for> linked to the input.',
			'The toggle button sets aria-pressed and updates aria-label between "Show password" and "Hide password".',
			'The strength label container uses aria-live="polite" to announce strength changes.'
		],
		focus: 'The whole field shows a 2px ring while the input has focus.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-coral',
		'pop-amber',
		'pop-sky',
		'pop-mint'
	],
	related: ['input', 'input-otp']
};
