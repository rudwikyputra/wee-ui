import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'DropdownMenu',
	slug: 'dropdown-menu',
	description:
		'A contextual menu of actions, toggles and submenus anchored to a button, built on Bits UI Dropdown Menu.',
	category: 'overlay',
	tier: 'lite',
	registryItem: 'dropdown-menu',
	source: 'src/lib/components/ui/DropdownMenu.svelte',
	importName: 'DropdownMenu',
	bitsUi: 'https://bits-ui.com/docs/components/dropdown-menu',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'kbd', 'badge'],
	props: [
		{
			name: 'open',
			type: 'boolean',
			default: 'false',
			description: 'Whether the menu is shown. Bindable: use bind:open.'
		},
		{
			name: 'items',
			type: 'DropdownMenuEntry[]',
			description:
				'Menu entries: items, checkboxes, radio groups, labelled groups, submenus and separators.'
		},
		{
			name: 'side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			default: "'bottom'",
			description: 'Preferred side of the trigger. It flips when there is no room.'
		},
		{
			name: 'align',
			type: "'start' | 'center' | 'end'",
			default: "'start'",
			description: 'Alignment along the trigger.'
		},
		{
			name: 'sideOffset',
			type: 'number',
			default: '8',
			description: 'Gap between the trigger and the menu panel, in pixels.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the menu panel, for example a minimum width.'
		}
	],
	snippets: [
		{
			name: 'trigger',
			type: 'Snippet<[{ props }]>',
			required: true,
			description:
				'The element that opens the menu. Spread props on it, for example <Button {...props}>.'
		},
		{
			name: 'header',
			type: 'Snippet',
			description: 'Optional content above the items, separated by a divider.'
		},
		{
			name: 'children',
			type: 'Snippet',
			description: 'Custom menu body when items is omitted.'
		}
	],
	dataAttributes: [
		{
			name: 'data-state',
			type: "'open' | 'closed' | 'checked' | 'unchecked'",
			description: 'Set by Bits UI on the trigger, panel, sub-triggers and checkable items.'
		},
		{
			name: 'data-highlighted',
			type: 'string',
			description: 'Present while an item is focused or hovered.'
		},
		{
			name: 'data-disabled',
			type: 'string',
			description: 'Present when an item is disabled.'
		},
		{
			name: 'data-side',
			type: "'top' | 'right' | 'bottom' | 'left'",
			description: 'The side the menu ended up on after flipping.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Enter'],
				description: 'Opens the menu from the trigger, or activates the highlighted item.'
			},
			{
				keys: ['Space'],
				description: 'Opens the menu from the trigger, or toggles the highlighted item.'
			},
			{ keys: ['ArrowDown'], description: 'Moves focus to the next enabled item.' },
			{ keys: ['ArrowUp'], description: 'Moves focus to the previous enabled item.' },
			{ keys: ['ArrowRight'], description: 'Opens a submenu when its trigger is highlighted.' },
			{
				keys: ['ArrowLeft'],
				description: 'Closes the active submenu and returns focus to its trigger.'
			},
			{ keys: ['Esc'], description: 'Closes the menu and returns focus to the trigger.' }
		],
		aria: [
			'The trigger has aria-haspopup="menu", aria-expanded and aria-controls pointing at the panel.',
			'The panel has role menu; entries render as menuitem, menuitemcheckbox, menuitemradio or labelled group elements.'
		],
		focus:
			'Opening the menu moves focus inside with roving tabindex and typeahead search. Selecting an item or pressing Esc returns focus to the trigger.'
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
	related: ['context-menu', 'popover', 'dialog', 'button']
};
