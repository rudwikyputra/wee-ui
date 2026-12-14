import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Combobox',
	slug: 'combobox',
	description:
		'A searchable single or multi-select combobox with option groups, removable chips, creatable tags, clearable selection, avatars, and async loading states, built on Bits UI Combobox.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'combobox',
	source: 'src/lib/components/ui/Combobox.svelte',
	importName: 'Combobox',
	bitsUi: 'https://bits-ui.com/docs/components/combobox',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'spinner'],
	props: [
		{
			name: 'type',
			type: "'single' | 'multiple'",
			default: "'single'",
			description: 'Single-value selection or multi-select mode with inline removable chips.'
		},
		{
			name: 'value',
			type: 'string | string[]',
			default: "'' / []",
			description:
				'Selected value in single mode, or an array of values in multiple mode. Bindable: use bind:value.'
		},
		{
			name: 'searchValue',
			type: 'string',
			default: "''",
			description: 'Current search query typed in the input. Bindable: use bind:searchValue.'
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the option listbox is open. Bindable: use bind:open.'
		},
		{
			name: 'items',
			type: 'ComboboxItem[]',
			description:
				'Flat list of options: { value, label, description?, icon?, avatar?, disabled? }.'
		},
		{
			name: 'groups',
			type: 'ComboboxGroup[]',
			description: 'Grouped options rendered under section headings: { label, items }.'
		},
		{
			name: 'placeholder',
			type: 'string',
			default: "'Select an option...'",
			description: 'Placeholder text when nothing is selected.'
		},
		{
			name: 'searchPlaceholder',
			type: 'string',
			default: "'Search...'",
			description: 'Placeholder text when filtering or after chips are selected in multiple mode.'
		},
		{
			name: 'emptyText',
			type: 'string',
			default: "'No results found.'",
			description: 'Message shown inside the dropdown when no options match and loading is false.'
		},
		{
			name: 'loading',
			type: 'boolean',
			default: 'false',
			description: 'Shows an inline Spinner and Searching... indicator inside the dropdown.'
		},
		{
			name: 'filterable',
			type: 'boolean',
			default: 'true',
			description:
				'Filters items and groups client-side by label. Set to false when filtering asynchronously.'
		},
		{
			name: 'creatable',
			type: 'boolean',
			default: 'false',
			description:
				'Allows creating a new option when the typed searchValue does not match any existing item.'
		},
		{
			name: 'clearable',
			type: 'boolean',
			default: 'false',
			description: 'Shows a clear X button to reset the selected value or chips.'
		},
		{
			name: 'maxTagCount',
			type: 'number',
			description:
				'Maximum number of chips rendered inline in multiple mode before showing a +N more badge.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label linked to the combobox input.'
		},
		{
			name: 'hint',
			type: 'string',
			description: 'Helper text rendered below the input.'
		},
		{
			name: 'error',
			type: 'string',
			description: 'Error message. Highlights the border in coral and replaces the hint.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Dims the control and prevents typing, opening, or removing chips.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name used by hidden inputs for native form submission.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input id. A unique one is generated automatically if omitted.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the combobox input when no visible label is provided.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'Extra element id(s), merged with the built-in hint or error id.'
		},
		{
			name: 'aria-invalid',
			type: 'boolean',
			description: 'Applies invalid coral styling and aria-invalid when composed inside Field.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer wrapper, merged with cn().'
		}
	],
	events: [
		{
			name: 'onSearchChange',
			type: '(query: string) => void',
			description: 'Called when the user updates or clears the search query.'
		},
		{
			name: 'onValueChange',
			type: '(value: string | string[]) => void',
			description: 'Called whenever the selected value or chip list changes.'
		},
		{
			name: 'onCreate',
			type: '(query: string) => ComboboxItem | string | void',
			description:
				'Called when the user selects the Create option. Return a ComboboxItem or value string to customize the created item.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the input, toggle button, and listbox content.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on the input, toggle button, and disabled items.'
		},
		{
			name: 'data-highlighted',
			type: "''",
			description: 'Present on the option currently highlighted by pointer or keyboard.'
		},
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on selected options.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['↓'],
				description: 'Opens the listbox from the input, or moves highlight to the next option.'
			},
			{
				keys: ['↑'],
				description: 'Moves highlight to the previous option, or closes the menu with Alt.'
			},
			{
				keys: ['Enter'],
				description: 'Selects the highlighted option and closes the menu in single mode.'
			},
			{
				keys: ['Esc'],
				description: 'Closes the listbox and restores the active label in single mode.'
			},
			{
				keys: ['Tab'],
				description: 'Closes the listbox and moves focus to the next control.'
			},
			{
				keys: ['Backspace'],
				description:
					'Removes the last selected chip in multiple mode when the search input is empty.'
			}
		],
		aria: [
			'The input has role="combobox", aria-autocomplete="list", aria-expanded, and aria-controls pointing at the listbox.',
			'The dropdown uses role="listbox" with aria-multiselectable="true" in multiple mode and updates aria-activedescendant as options are highlighted.',
			'When label is set, <label for> links directly to the combobox input; otherwise pass aria-label.',
			'Errors set aria-invalid="true" on the input and link aria-describedby to the error text.'
		],
		focus:
			'Focus remains on the text input while the listbox is open so typing and arrow navigation work seamlessly without losing cursor context.'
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
	related: ['select', 'popover', 'field', 'input']
};
