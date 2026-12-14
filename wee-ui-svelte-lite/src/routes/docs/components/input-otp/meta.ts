import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'InputOTP',
	slug: 'input-otp',
	description:
		'A segmented one-time password and PIN input with paste, grouping, and masking, built on Bits UI PinInput.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'input-otp',
	source: 'src/lib/components/ui/InputOTP.svelte',
	importName: 'InputOTP',
	bitsUi: 'https://bits-ui.com/docs/components/pin-input',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'The entered code string. Bindable: use bind:value.'
		},
		{
			name: 'maxlength',
			type: 'number',
			default: '6',
			description:
				'Total number of cells. When omitted and groups is set, defaults to the sum of group sizes.'
		},
		{
			name: 'groups',
			type: 'number[]',
			description:
				'Optional cell counts per group, such as [3, 3] or [2, 2, 2], separated by dashes.'
		},
		{
			name: 'pattern',
			type: 'string',
			default: 'REGEXP_ONLY_DIGITS',
			description:
				'Regex pattern string validating allowed characters. Import presets like REGEXP_ONLY_CHARS or REGEXP_ONLY_DIGITS_AND_CHARS from bits-ui.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label linked to the underlying input element.'
		},
		{
			name: 'hint',
			type: 'string',
			description: 'Helper text shown below the cells when there is no error message.'
		},
		{
			name: 'error',
			type: 'string | boolean',
			description:
				'Marks the cells invalid in coral. String values render an alert message and replace the hint.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Prevents typing or pasting and dims all cells.'
		},
		{
			name: 'mask',
			type: 'boolean',
			default: 'false',
			description: 'Masks entered characters as dots inside each cell for sensitive PINs.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name passed to the underlying input for form submission.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input id used by the label. A unique one is generated when left out.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the OTP input when no visible label is set.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'Extra element id(s), merged with the built-in hint or error id.'
		},
		{
			name: 'aria-invalid',
			type: 'boolean',
			description: 'Marks the cells invalid when driven externally, such as inside a Field wrapper.'
		},
		{
			name: 'autocomplete',
			type: 'HTMLInputAttributes["autocomplete"]',
			default: "'one-time-code'",
			description: 'Browser autofill hint passed to the hidden input.'
		},
		{
			name: 'inputmode',
			type: 'HTMLInputAttributes["inputmode"]',
			default: "'numeric'",
			description:
				'Virtual keyboard hint. Defaults to numeric for digits-only patterns and text otherwise.'
		},
		{
			name: 'pasteTransformer',
			type: '(text: string) => string',
			description:
				'Transforms pasted text before validation. By default, whitespace and hyphens are stripped.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer wrapper, merged with cn().'
		}
	],
	events: [
		{
			name: 'onComplete',
			type: '(code: string) => void',
			description: 'Called once when every cell in the OTP input has been filled.'
		},
		{
			name: 'onValueChange',
			type: '(value: string) => void',
			description: 'Called whenever the code value changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-pin-input-root',
			type: "''",
			description: 'Set by Bits UI on the cells container.'
		},
		{
			name: 'data-pin-input-cell',
			type: "''",
			description: 'Set by Bits UI on each cell element.'
		},
		{
			name: 'data-active',
			type: "''",
			description: 'Present on the cell currently holding focus or selection.'
		},
		{
			name: 'data-inactive',
			type: "''",
			description: 'Present on cells that are not currently active.'
		},
		{
			name: 'data-filled',
			type: "''",
			description: 'Present on cells that contain a character.'
		},
		{
			name: 'data-invalid',
			type: "''",
			description: 'Present on each cell when error or aria-invalid is set.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on each cell when disabled is true.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus into and out of the OTP input.' },
			{
				keys: ['0–9'],
				description: 'Enters a character in the active cell and advances to the next slot.'
			},
			{ keys: ['←'], description: 'Moves the selection cursor one cell to the left.' },
			{ keys: ['→'], description: 'Moves the selection cursor one cell to the right.' },
			{
				keys: ['Backspace'],
				description: 'Clears the active or previous cell and moves backward.'
			},
			{ keys: ['Delete'], description: 'Deletes the character in the currently selected cell.' },
			{
				keys: ['Ctrl', 'V'],
				description: 'Pastes a code across cells, ignoring spaces and hyphens by default.'
			}
		],
		aria: [
			'Bits UI renders a single hidden <input autocomplete="one-time-code"> overlaid across the visual cells for native keyboard, paste, and autofill support.',
			'When label is set, a real <label for> points to the underlying <input> so clicking the label focuses the first empty cell.',
			'With an error message, aria-invalid is set on the input, the message renders with role="alert", and aria-describedby links to it; otherwise aria-describedby links to the hint.',
			'When mask is enabled, the visual cells show dots while the hidden input preserves the bound value for screen readers and form submission.',
			'Provide either label or aria-label when using the control without a visible heading.'
		],
		focus:
			'The active cell shows a 2px ring (primary by default, coral on error) and displays a blinking caret while empty.'
	},
	tokens: ['surface', 'border', 'foreground', 'muted-foreground', 'primary', 'pop-coral'],
	related: ['input', 'field', 'button']
};
