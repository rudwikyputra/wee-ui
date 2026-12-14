import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'DateRangePicker',
	slug: 'date-range-picker',
	description:
		'A dual segmented date range input paired with a multi-month calendar popover and quick presets, built on Bits UI DateRangePicker and @internationalized/date.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'date-range-picker',
	source: 'src/lib/components/ui/DateRangePicker.svelte',
	importName: 'DateRangePicker',
	bitsUi: 'https://bits-ui.com/docs/components/date-range-picker',
	dependencies: ['bits-ui', '@internationalized/date', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'field'],
	props: [
		{
			name: 'value',
			type: 'DateRange | undefined',
			default: 'undefined',
			description: 'The selected { start, end } date range. Bindable: use bind:value.'
		},
		{
			name: 'placeholder',
			type: 'DateValue | undefined',
			default: 'undefined',
			description:
				'Controls the visible month when no range is selected and the initial date used when stepping segments. Bindable: use bind:placeholder.'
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
			description: 'Visible label rendered above the input and linked to the range field.'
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
			description: 'Shows a clear button inside the input when a start or end date is set.'
		},
		{
			name: 'presets',
			type: 'boolean | DateRangePreset[]',
			default: 'true',
			description:
				'Shows quick-select range presets (Today, Last 7 days, Last 30 days, This month). Pass false to hide or an array to customize.'
		},
		{
			name: 'numberOfMonths',
			type: 'number',
			default: '2 (desktop) / 1 (mobile)',
			description:
				'Number of calendar months shown side by side. Defaults to 2 on desktop and 1 on mobile.'
		},
		{
			name: 'pagedNavigation',
			type: 'boolean',
			default: 'false',
			description: 'When true, next/prev buttons shift all visible months instead of one month.'
		},
		{
			name: 'closeOnRangeSelect',
			type: 'boolean',
			default: 'true',
			description: 'Automatically closes the popover once both start and end dates are chosen.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input group id. A unique one is generated automatically when omitted.'
		},
		{
			name: 'name',
			type: 'string',
			description: 'Base form field name, emitting ${name}-start and ${name}-end hidden inputs.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible name for the date range group when no visible label is provided.'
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
			type: '(value: DateRange | undefined) => void',
			description: 'Called whenever the selected date range changes or is cleared.'
		}
	],
	dataAttributes: [
		{
			name: 'data-segment',
			type: "'month' | 'day' | 'year' | 'literal'",
			description: 'Present on each start and end date segment.'
		},
		{
			name: 'data-selection-start',
			type: "''",
			description: 'Present on the start day cell of the selected range.'
		},
		{
			name: 'data-selection-end',
			type: "''",
			description: 'Present on the end day cell of the selected range.'
		},
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on all day cells within the selected range.'
		},
		{
			name: 'data-highlighted',
			type: "''",
			description: 'Present on day cells hovered while selecting the end of a range.'
		},
		{
			name: 'data-today',
			type: "''",
			description: 'Present on the calendar cell and day button matching today.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on disabled inputs, segments, navigation buttons, and day cells.'
		},
		{
			name: 'data-invalid',
			type: "''",
			description: 'Present on the input group when error or aria-invalid is set.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['←', '→'],
				description:
					'Moves between start and end date segments, or steps across days in the calendar.'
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
				description: 'Opens the calendar from the trigger button, or sets the range start/end day.'
			},
			{
				keys: ['Esc'],
				description: 'Closes the calendar popover and returns focus to the trigger button.'
			}
		],
		aria: [
			'Each editable segment uses role="spinbutton" with aria-valuemin, aria-valuemax, aria-valuenow, and aria-valuetext.',
			'The range container uses role="group" and connects to DateRangePicker.Label and hint/error messages.',
			'The calendar button exposes aria-haspopup="dialog", aria-expanded, and aria-controls pointing to the popover panel.'
		],
		focus:
			'Opening the calendar moves focus inside the popover; pressing Esc or completing a range restores focus to the trigger.'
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
	related: ['date-picker', 'field', 'popover', 'input']
};
