import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Field',
	slug: 'field',
	description:
		'A form field wrapper that pairs Label, hint and error alerts, and passes ARIA and id props to its control.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'field',
	source: 'src/lib/components/ui/Field.svelte',
	importName: 'Field',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'label'],
	props: [
		{
			name: 'label',
			type: 'string',
			description: 'Visible label text rendered with Label and linked to the control id.'
		},
		{
			name: 'hint',
			type: 'string',
			description: 'Helper text shown below the control when there is no error.'
		},
		{
			name: 'error',
			type: 'string',
			description:
				'Error message rendered with role="alert". Replaces the hint and marks the field invalid.'
		},
		{
			name: 'required',
			type: 'boolean',
			default: 'false',
			description: 'Passes required to Label, showing a coral asterisk and screen-reader text.'
		},
		{
			name: 'optional',
			type: 'boolean',
			default: 'false',
			description: 'Passes optional to Label when required is false.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Dims the label and forwards disabled: true to the children snippet.'
		},
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal'",
			default: "'vertical'",
			description:
				'Stacks label above the control, or places it in a 160px left column from the sm breakpoint.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Control id. A unique one is generated automatically when omitted.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer field wrapper, merged with cn().'
		},
		{
			name: 'labelClass',
			type: 'string',
			description: 'Extra classes passed to Label, merged with cn().'
		},
		{
			name: 'controlClass',
			type: 'string',
			description: 'Extra classes for the control and message column, merged with cn().'
		}
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet<[FieldControlProps]>',
			description:
				'Control slot receiving { id, describedBy, invalid, disabled } to bind onto the form control.'
		},
		{
			name: 'labelExtra',
			type: 'Snippet',
			description: 'Optional secondary slot next to the label, such as a "Forgot password?" link.'
		}
	],
	dataAttributes: [
		{
			name: 'data-invalid',
			type: "''",
			description: 'Present on the outer field wrapper when error is set.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the outer field wrapper when disabled is true.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus directly into and out of the slotted form control.'
			}
		],
		aria: [
			'Label links <label for> to field.id so clicking the label focuses or toggles the control.',
			'When error is set, the message renders with role="alert" and field.describedBy points to it; otherwise field.describedBy points to the hint.',
			'field.invalid is true whenever error is non-empty; forward it to aria-invalid on controls that support it.'
		],
		focus: 'Field itself is not focusable; focus ring behavior comes from the wrapped control.'
	},
	tokens: ['foreground', 'muted-foreground', 'pop-coral'],
	related: ['label', 'input', 'textarea', 'select', 'checkbox']
};
