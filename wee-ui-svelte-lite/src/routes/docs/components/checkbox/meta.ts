import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Checkbox',
	slug: 'checkbox',
	description:
		'A binary or indeterminate checkbox and grouped checklist, built on Bits UI Checkbox.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'checkbox',
	source: 'src/lib/components/ui/Checkbox.svelte',
	importName: 'Checkbox',
	bitsUi: 'https://bits-ui.com/docs/components/checkbox',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'checked',
			type: 'boolean',
			default: 'false',
			description: 'Checked state. Bindable: use bind:checked.'
		},
		{
			name: 'indeterminate',
			type: 'boolean',
			default: 'false',
			description: 'Mixed state for parent checkboxes. Bindable: use bind:indeterminate.'
		},
		{
			name: 'value',
			type: 'string',
			description: 'Value used to identify the checkbox inside a CheckboxGroup.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label text linked to the checkbox.'
		},
		{
			name: 'description',
			type: 'string',
			description: 'Helper text shown under the label and linked via aria-describedby.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Prevents interaction and dims the checkbox and label.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name. Renders a hidden checkbox input when provided.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Control id. A unique one is generated when you leave it out.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible label when no visible label or children snippet is provided.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'ID of an external description or error element.'
		},
		{
			name: 'aria-invalid',
			type: 'boolean',
			description: 'Marks the checkbox invalid and turns the border coral.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer wrapper, merged with cn().'
		}
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Optional custom label content. Replaces the label prop when provided.'
		}
	],
	events: [
		{
			name: 'onCheckedChange',
			type: '(checked: boolean) => void',
			description: 'Called when the checked state changes.'
		},
		{
			name: 'onIndeterminateChange',
			type: '(indeterminate: boolean) => void',
			description: 'Called when the indeterminate state changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'checked' | 'unchecked' | 'indeterminate'",
			description: 'Set by Bits UI on the checkbox button.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present when the checkbox or its parent CheckboxGroup is disabled.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus into and out of the checkbox.' },
			{
				keys: ['Space'],
				description: 'Toggles the focused checkbox between checked and unchecked.'
			}
		],
		aria: [
			'Bits UI sets role checkbox and updates aria-checked to "true", "false" or "mixed".',
			'Clicking the label or description toggles the checkbox through <label for>.',
			'A checkbox without a visible label or children needs an aria-label.',
			'CheckboxGroup sets role group and links its label with aria-labelledby.'
		],
		focus: 'A 2px focus ring shows only for keyboard focus (focus-visible).'
	},
	tokens: [
		'surface',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'primary-foreground',
		'pop-coral'
	],
	related: ['radio-group', 'switch', 'label', 'field']
};
