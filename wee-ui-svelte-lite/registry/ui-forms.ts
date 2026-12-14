import type { RegistryItem } from 'jsrepo/config';

// UI: form and input components (Fase 1 adds here)
export const uiForms: RegistryItem[] = [
	{
		name: 'button',
		type: 'ui',
		title: 'Button',
		description: 'Tactile button/anchor component with 5 variants and 4 sizes',
		categories: ['ui', 'primitives'],
		files: [{ path: 'src/lib/components/ui/Button.svelte' }]
	},
	{
		name: 'input',
		type: 'ui',
		title: 'Input',
		description:
			'Bindable Svelte 5 input with label, hint, error state, and leading/trailing snippets',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Input.svelte' }]
	},
	{
		name: 'label',
		type: 'ui',
		title: 'Label',
		description:
			'Accessible form label built on Bits UI Label with required, optional, and disabled states',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Label.svelte' }]
	},
	{
		name: 'field',
		type: 'ui',
		title: 'Field',
		description:
			'Accessible form field wrapper composing Label with hint, error alert, and vertical/horizontal layouts',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Field.svelte' }]
	},
	{
		name: 'textarea',
		type: 'ui',
		title: 'Textarea',
		description:
			'Bindable Svelte 5 textarea with label, hint, error state, auto-resize, and character counter',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Textarea.svelte' }]
	},
	{
		name: 'checkbox',
		type: 'ui',
		title: 'Checkbox',
		description:
			'Binary and indeterminate checkbox with label, description, and CheckboxGroup built on Bits UI',
		categories: ['ui', 'forms'],
		files: [
			{ path: 'src/lib/components/ui/Checkbox.svelte' },
			{ path: 'src/lib/components/ui/CheckboxGroup.svelte' }
		]
	},
	{
		name: 'radio-group',
		type: 'ui',
		title: 'RadioGroup',
		description:
			'Accessible radio group built on Bits UI with default, horizontal, and card variants',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/RadioGroup.svelte' }]
	},
	{
		name: 'switch',
		type: 'ui',
		title: 'Switch',
		description:
			'Accessible toggle switch built on Bits UI Switch with label, description, and size variants',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Switch.svelte' }]
	},
	{
		name: 'select',
		type: 'ui',
		title: 'Select',
		description:
			'Single-select dropdown built on Bits UI Select with option groups, icons, descriptions, and error/hint states',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Select.svelte' }]
	},
	{
		name: 'slider',
		type: 'ui',
		title: 'Slider',
		description:
			'Bindable Svelte 5 slider with single/range modes, step ticks, vertical axis, and formatted readout',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Slider.svelte' }]
	},
	{
		name: 'toggle',
		type: 'ui',
		title: 'Toggle',
		description:
			'Two-state toggle button and single/multiple toggle group built on Bits UI Toggle and ToggleGroup',
		categories: ['ui', 'forms'],
		files: [
			{ path: 'src/lib/components/ui/Toggle.svelte' },
			{ path: 'src/lib/components/ui/ToggleGroup.svelte' }
		]
	},
	{
		name: 'button-group',
		type: 'ui',
		title: 'ButtonGroup',
		description:
			'Container that joins adjacent buttons horizontally or vertically with seamless borders and optional dividers',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/ButtonGroup.svelte' }]
	},
	{
		name: 'combobox',
		type: 'ui',
		title: 'Combobox',
		description:
			'Searchable single or multi-select combobox built on Bits UI Combobox with option groups, removable chips, and async loading states',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Combobox.svelte' }]
	},
	{
		name: 'date-picker',
		type: 'ui',
		title: 'DatePicker',
		description:
			'Segmented date input and calendar popover built on Bits UI DatePicker and @internationalized/date',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/DatePicker.svelte' }]
	},
	{
		name: 'input-otp',
		type: 'ui',
		title: 'InputOTP',
		description:
			'Segmented OTP and PIN input built on Bits UI PinInput with grouping, masking, paste support, and error/hint states',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/InputOTP.svelte' }]
	},
	{
		name: 'date-range-picker',
		type: 'ui',
		title: 'DateRangePicker',
		description:
			'Dual-month date range picker with quick presets built on Bits UI DateRangePicker and @internationalized/date',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/DateRangePicker.svelte' }]
	},
	{
		name: 'file-upload',
		type: 'ui',
		title: 'FileUpload',
		description:
			'Drag-and-drop file upload dropzone with file list, size formatting, maxSize validation, and progress display',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/FileUpload.svelte' }]
	},
	{
		name: 'tag-input',
		type: 'ui',
		title: 'TagInput',
		description:
			'Lightweight multi-tag input with Enter/comma addition, Backspace removal, duplicate prevention, and maxTags',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/TagInput.svelte' }]
	},
	{
		name: 'copy-input',
		type: 'ui',
		title: 'CopyInput',
		description:
			'Read-only input or code field with one-click copy-to-clipboard button and visual feedback',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/CopyInput.svelte' }]
	},
	{
		name: 'password-input',
		type: 'ui',
		title: 'PasswordInput',
		description:
			'Password input with visibility toggle and optional 4-segment password strength meter',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/PasswordInput.svelte' }]
	}
];
