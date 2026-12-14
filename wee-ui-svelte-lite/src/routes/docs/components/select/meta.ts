import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Select',
	slug: 'select',
	description:
		'A single-select dropdown with option groups, icons, hint and error states, built on Bits UI Select.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'select',
	source: 'src/lib/components/ui/Select.svelte',
	importName: 'Select',
	bitsUi: 'https://bits-ui.com/docs/components/select',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'The selected option value. Bindable: use bind:value.'
		},
		{
			name: 'items',
			type: 'SelectItem[]',
			description: 'Options list: { value, label, description?, icon?, disabled? }.'
		},
		{
			name: 'groups',
			type: 'SelectGroup[]',
			description: 'Grouped options: { label, items }.'
		},
		{
			name: 'placeholder',
			type: 'string',
			default: "'Select an option...'",
			description: 'Text shown in the trigger before an option is selected.'
		},
		{ name: 'label', type: 'string', description: 'Visible label linked to the trigger.' },
		{ name: 'hint', type: 'string', description: 'Help text under the trigger.' },
		{
			name: 'error',
			type: 'string',
			description: 'Error text. Turns the border coral and replaces the hint.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Fades the trigger and prevents opening the menu.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name. Renders a hidden input for form submission when set.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Trigger id. A unique one is generated when you leave it out.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the trigger when no visible label is used.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'Extra element id(s), merged with the built-in hint or error id.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer field wrapper.' },
		{ name: 'triggerClass', type: 'string', description: 'Classes for the trigger button.' }
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: string) => void',
			description: 'Called when the selected option changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the trigger and listbox content.'
		},
		{
			name: 'data-placeholder',
			type: "''",
			description: 'Present on the trigger when no option is selected.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the trigger when disabled and on disabled options.'
		},
		{
			name: 'data-highlighted',
			type: "''",
			description: 'Present on the option highlighted by pointer or keyboard.'
		},
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on the currently selected option.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Space'],
				description: 'Opens the menu from the trigger, or selects the highlighted option.'
			},
			{
				keys: ['Enter'],
				description: 'Opens the menu from the trigger, or selects the highlighted option.'
			},
			{ keys: ['↓'], description: 'Opens the menu or moves highlight to the next option.' },
			{ keys: ['↑'], description: 'Opens the menu or moves highlight to the previous option.' },
			{ keys: ['Home'], description: 'Highlights the first enabled option.' },
			{ keys: ['End'], description: 'Highlights the last enabled option.' },
			{ keys: ['Esc'], description: 'Closes the menu without changing the selection.' },
			{ keys: ['Tab'], description: 'Closes the menu and moves focus to the next element.' }
		],
		aria: [
			'The trigger has role combobox, aria-haspopup="listbox", and aria-expanded.',
			'The visible label uses <label for> pointing to the trigger id.',
			'With an error, the trigger sets aria-invalid and aria-describedby points to the error text; otherwise aria-describedby points to the hint.',
			'A Select without a visible label needs an aria-label.'
		],
		focus:
			'Focus stays on the trigger while the menu is open; arrow keys and typeahead update aria-activedescendant on the highlighted option.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-coral'
	],
	related: ['radio-group', 'input', 'field']
};
