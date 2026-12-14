import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'ContextMenu',
	slug: 'context-menu',
	description:
		'A floating menu opened by right-clicking or long-pressing a surface, built on Bits UI Context Menu.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'context-menu',
	source: 'src/lib/components/ui/ContextMenu.svelte',
	importName: 'ContextMenu',
	bitsUi: 'https://bits-ui.com/docs/components/context-menu',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'kbd'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the context menu is open. Bindable: use bind:open.'
		},
		{
			name: 'items',
			type: 'ContextMenuEntry[]',
			description:
				'Menu entries: items, checkboxes, radio groups, labeled groups, submenus, and separators.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Disables opening the menu from the trigger area.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root menu content panel.'
		},
		{
			name: 'triggerClass',
			type: 'string',
			description: 'Extra classes for the right-clickable trigger wrapper.'
		}
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'The trigger area that opens the context menu on right-click or long-press.'
		},
		{
			name: 'menu',
			type: 'Snippet',
			description: 'Custom menu content used when items is omitted.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed' | 'checked' | 'unchecked'",
			description: 'Set by Bits UI on triggers, submenu triggers, checkbox items, and radio items.'
		},
		{
			name: 'data-highlighted',
			type: "''",
			description: 'Present on the active menu item when hovered or focused via keyboard.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Present on disabled triggers and menu entries.'
		},
		{
			name: 'data-side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			description: 'The side the menu or submenu landed on after collision flipping.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Shift', 'F10'],
				description: 'Opens the context menu when focus is inside the trigger area.'
			},
			{ keys: ['↓'], description: 'Moves focus to the next enabled menu item.' },
			{ keys: ['↑'], description: 'Moves focus to the previous enabled menu item.' },
			{ keys: ['→'], description: 'Opens the focused submenu and moves focus into it.' },
			{ keys: ['←'], description: 'Closes the open submenu and returns focus to its trigger.' },
			{
				keys: ['Enter'],
				description: 'Activates the highlighted item or toggles a checkbox or radio item.'
			},
			{ keys: ['Space'], description: 'Activates the highlighted item.' },
			{ keys: ['Home'], description: 'Moves focus to the first enabled menu item.' },
			{ keys: ['End'], description: 'Moves focus to the last enabled menu item.' },
			{ keys: ['Esc'], description: 'Closes the menu and restores focus.' }
		],
		aria: [
			'Menu surfaces render with role="menu" and aria-orientation="vertical".',
			'Entries use role="menuitem", role="menuitemcheckbox", or role="menuitemradio" with aria-checked.',
			'Groups and radio groups set role="group" with aria-labelledby pointing to their heading.'
		],
		focus:
			'Focus moves into the menu when it opens, supports roving arrow keys and typeahead search, and closes cleanly on Esc, selection, or outside interaction.'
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
	related: ['dropdown-menu', 'popover', 'dialog']
};
