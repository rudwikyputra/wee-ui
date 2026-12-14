import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Command',
	slug: 'command',
	description:
		'A searchable command menu and keyboard launcher that works inline or inside a modal dialog, built on Bits UI Command.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'command',
	source: 'src/lib/components/ui/Command.svelte',
	importName: 'Command',
	bitsUi: 'https://bits-ui.com/docs/components/command',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'dialog', 'kbd', 'badge'],
	props: [
		{
			name: 'dialog',
			type: 'boolean',
			default: 'false',
			description: 'Renders the command palette inside an accessible modal dialog when true.'
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Controls visibility in dialog mode. Bindable: use bind:open.'
		},
		{
			name: 'shortcut',
			type: 'boolean',
			default: 'false',
			description: 'Binds ⌘K / Ctrl+K on the window to toggle open when dialog is true.'
		},
		{
			name: 'title',
			type: 'string',
			default: "'Command Palette'",
			description: 'Accessible label for the command root and screen-reader dialog title.'
		},
		{
			name: 'items',
			type: 'CommandEntry[]',
			description:
				'Command entries grouped by item.group with optional icons, descriptions, badges, keywords and shortcuts.'
		},
		{
			name: 'value',
			type: 'string',
			default: "''",
			description: 'Value of the currently highlighted command item. Bindable: use bind:value.'
		},
		{
			name: 'search',
			type: 'string',
			default: "''",
			description: 'Current query text in the search input. Bindable: use bind:search.'
		},
		{
			name: 'placeholder',
			type: 'string',
			default: "'Type a command or search...'",
			description: 'Placeholder text shown in the search input.'
		},
		{
			name: 'emptyText',
			type: 'string',
			default: "'No results found.'",
			description: 'Primary message shown when no commands match the current search.'
		},
		{
			name: 'showFooter',
			type: 'boolean',
			default: 'true',
			description: 'Shows the bottom keyboard hint bar and matching command count.'
		},
		{
			name: 'onSelect',
			type: '(item: CommandEntry) => void',
			description: 'Called when an enabled command entry is activated via click or Enter.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes merged onto the command container or modal panel.'
		}
	],
	snippets: [
		{
			name: 'empty',
			type: 'Snippet',
			description: 'Custom empty state rendered when no items match or items is empty.'
		},
		{
			name: 'children',
			type: 'Snippet',
			description: 'Custom Bits UI Command.Group and Command.Item markup when items is omitted.'
		}
	],
	dataAttributes: [
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on the currently highlighted command item.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on disabled command items.'
		},
		{
			name: 'data-value',
			type: 'string',
			description: 'Normalized item or group value assigned by Bits UI.'
		},
		{
			name: 'data-state',
			type: "'open' | 'closed'",
			description: 'Set by Bits UI on the overlay and panel in dialog mode.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['↓'], description: 'Moves selection to the next enabled command.' },
			{ keys: ['↑'], description: 'Moves selection to the previous enabled command.' },
			{ keys: ['Home'], description: 'Jumps to the first enabled command.' },
			{ keys: ['End'], description: 'Jumps to the last enabled command.' },
			{ keys: ['Enter'], description: 'Runs the currently highlighted command.' },
			{
				keys: ['⌘', 'K'],
				description: 'Toggles the command dialog on macOS when dialog and shortcut are enabled.'
			},
			{
				keys: ['Ctrl', 'K'],
				description:
					'Toggles the command dialog on Windows and Linux when dialog and shortcut are enabled.'
			},
			{ keys: ['Esc'], description: 'Closes the command dialog in dialog mode.' }
		],
		aria: [
			'The search input uses role="combobox" with aria-autocomplete="list", aria-controls and aria-activedescendant pointing at the active option.',
			'The results container uses role="listbox", with each group rendered as role="group" labelled by its heading and each command as role="option".',
			'When dialog is true, Dialog renders with role="dialog", aria-modal and an accessible sr-only title.'
		],
		focus:
			'In dialog mode, focus moves directly into the search input on open and returns to the trigger on close. Arrow keys navigate options while focus stays in the input so typing never interrupts.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground', 'primary'],
	related: ['dialog', 'kbd', 'combobox', 'dropdown-menu']
};
