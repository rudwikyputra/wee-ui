import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'DatePicker',
	slug: 'date-picker',
	description:
		'A segmented date input paired with a calendar popover, built on Bits UI DatePicker and @internationalized/date.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'date-picker',
	source: 'src/lib/components/ui/DatePicker.svelte',
	importName: 'DatePicker',
	bitsUi: 'https://bits-ui.com/docs/components/date-picker',
	dependencies: ['bits-ui', '@internationalized/date', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'field'],
	props: [
		{
			name: 'value',
			type: 'DateValue | undefined',
			default: 'undefined',
			description: 'The selected date value. Bindable: use bind:value.'
		},
		{
			name: 'placeholder',
			type: 'DateValue | undefined',
			default: 'undefined',
			description:
				'Controls the visible month when no date is selected and the initial date used when stepping segments. Bindable: use bind:placeholder.'
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the calendar popover is open. Bindable: use bind:open.'
		},
		{
			name: 'minValue',
			type: 'DateValue',
			description: 'Earliest selectable date. Dates before this are disabled in the calendar.'
		},
		{
			name: 'maxValue',
			type: 'DateValue',
			description: 'Latest selectable date. Dates after this are disabled in the calendar.'
		},
		{
			name: 'isDateDisabled',
			type: '(date: DateValue) => boolean',
			description: 'Predicate that disables matching dates so they cannot be focused or selected.'
		},
		{
			name: 'isDateUnavailable',
			type: '(date: DateValue) => boolean',
			description:
				'Predicate that marks matching dates as unavailable with strikethrough coral styling.'
		},
		{
			name: 'locale',
			type: 'string',
			default: "'en-US'",
			description: 'BCP 47 locale tag controlling segment order, month names, and weekday labels.'
		},
		{
			name: 'weekdayFormat',
			type: "'narrow' | 'short' | 'long'",
			default: "'short'",
			description: 'Formatting style for weekday column headers in the calendar grid.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Visible label rendered above the input and linked to the date segments.'
		},
		{
			name: 'hint',
			type: 'string',
			description: 'Helper text rendered below the input when there is no error.'
		},
		{
			name: 'error',
			type: 'string',
			description: 'Error message shown below the input. Turns the border coral and replaces hint.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Dims the input, disables segment editing, and prevents opening the calendar.'
		},
		{
			name: 'readonly',
			type: 'boolean',
			default: 'false',
			description: 'Allows navigating segments and inspecting the calendar without changing value.'
		},
		{
			name: 'clearable',
			type: 'boolean',
			default: 'false',
			description:
				'Shows a clear button inside the input and calendar footer when a date is selected.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input group id. A unique one is generated automatically when omitted.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Form field name. Renders a hidden input with the ISO date string when set.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the date group when no visible label is provided.'
		},
		{
			name: 'aria-describedby',
			type: 'string',
			description: 'Extra element id(s), merged with the built-in hint or error id.'
		},
		{
			name: 'aria-invalid',
			type: 'boolean',
			description: 'Marks the control invalid externally, for example via Field.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the outer field wrapper, merged with cn().'
		}
	],
	events: [
		{
			name: 'onValueChange',
			type: '(value: DateValue | undefined) => void',
			description: 'Called whenever the selected date changes or is cleared.'
		}
	],
	dataAttributes: [
		{
			name: 'data-segment',
			type: "'month' | 'day' | 'year' | 'literal' | 'trigger'",
			description: 'Present on each date segment and the calendar trigger button.'
		},
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the calendar trigger and popover panel.'
		},
		{
			name: 'data-today',
			type: "''",
			description: 'Present on the calendar cell and day button matching today.'
		},
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on the currently selected day cell.'
		},
		{
			name: 'data-outside-month',
			type: "''",
			description: 'Present on leading or trailing days belonging to adjacent months.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on disabled inputs, segments, navigation buttons, and day cells.'
		},
		{
			name: 'data-unavailable',
			type: "''",
			description: 'Present on dates matched by isDateUnavailable.'
		},
		{
			name: 'data-invalid',
			type: "''",
			description: 'Present on the input group when error, aria-invalid, or range validation fails.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['←', '→'],
				description:
					'Moves between date segments and the calendar trigger, or steps across days in the calendar.'
			},
			{
				keys: ['↑', '↓'],
				description:
					'Increments or decrements the focused date segment, or moves one week in the calendar.'
			},
			{
				keys: ['0-9'],
				description: 'Types numeric values directly into the focused month, day, or year segment.'
			},
			{
				keys: ['Backspace'],
				description: 'Clears digits from the active segment or steps back to the previous segment.'
			},
			{
				keys: ['Enter'],
				description: 'Opens the calendar from the trigger button, or selects the focused day.'
			},
			{
				keys: ['Space'],
				description: 'Opens the calendar from the trigger button, or selects the focused day.'
			},
			{
				keys: ['Esc'],
				description: 'Closes the calendar popover and returns focus to the trigger button.'
			},
			{
				keys: ['Tab'],
				description:
					'Moves focus out of the date segments or between controls inside the open calendar.'
			}
		],
		aria: [
			'Each editable segment uses role="spinbutton" with aria-valuemin, aria-valuemax, aria-valuenow, and aria-valuetext.',
			'The segment container uses role="group" and links to DatePicker.Label via aria-labelledby.',
			'The calendar button exposes aria-haspopup="dialog", aria-expanded, and aria-controls pointing to the popover panel.',
			'When error or Field invalid state is set, aria-invalid="true" and aria-describedby connect the error text.'
		],
		focus:
			'Opening the calendar traps focus inside the popover and moves focus to the currently selected or focused day; pressing Esc or selecting a date restores focus cleanly.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'primary-foreground',
		'pop-coral'
	],
	related: ['field', 'popover', 'input', 'combobox']
};
