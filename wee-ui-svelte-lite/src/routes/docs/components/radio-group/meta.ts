import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'RadioGroup',
	slug: 'radio-group',
	description:
		'A single-choice radio group with vertical, horizontal and card styles, built on Bits UI RadioGroup.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'radio-group',
	source: 'src/lib/components/ui/RadioGroup.svelte',
	importName: 'RadioGroup',
	bitsUi: 'https://bits-ui.com/docs/components/radio-group',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'items',
			type: 'RadioGroupItem[]',
			required: true,
			description: 'Options to render: { value, label, description?, badge?, disabled? }.'
		},
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'The selected option value. Bindable: use bind:value.'
		},
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal'",
			default: "'vertical'",
			description: 'Layout direction and arrow-key navigation axis.'
		},
		{
			name: 'variant',
			type: "'default' | 'card'",
			default: "'default'",
			description: 'Visual style: compact radio list or bordered selectable cards.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Disables every option in the group.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name. Renders a hidden input for native form submission.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible label for the radio group when there is no visible heading.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'ID of an element describing the radio group.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root container.'
		}
	],
	snippets: [
		{
			name: 'item',
			type: 'Snippet<[RadioGroupItem, boolean]>',
			description: 'Custom renderer for each option, receiving the item and its checked state.'
		}
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: string) => void',
			description: 'Called when the selected value changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'checked' | 'unchecked'",
			description: 'Set by Bits UI on each radio item.'
		},
		{
			name: 'data-orientation',
			type: "'vertical' | 'horizontal'",
			description: 'Set on the root and each item.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the root or item when disabled.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus into or out of the radio group.' },
			{ keys: ['Space'], description: 'Selects the focused radio option.' },
			{ keys: ['↓'], description: 'Moves focus to the next option and selects it.' },
			{ keys: ['↑'], description: 'Moves focus to the previous option and selects it.' },
			{ keys: ['→'], description: 'Moves focus to the next option and selects it.' },
			{ keys: ['←'], description: 'Moves focus to the previous option and selects it.' },
			{ keys: ['Home'], description: 'Moves focus to the first option.' },
			{ keys: ['End'], description: 'Moves focus to the last option.' }
		],
		aria: [
			'Bits UI sets role radiogroup on the root and role radio with aria-checked on each item.',
			'In the default variant, each label uses <label for> so clicking the label or description selects the item.',
			'Disabled items are skipped during arrow-key navigation.',
			'Provide aria-label or aria-describedby when the group has no visible heading.'
		],
		focus:
			'Only the active item (or the first enabled item when none is selected) stays in the Tab order; arrow keys move focus between options.'
	},
	tokens: ['background', 'surface', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['checkbox', 'select', 'switch']
};
