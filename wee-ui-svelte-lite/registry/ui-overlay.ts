import type { RegistryItem } from 'jsrepo/config';

// UI: overlay components (Fase 2 adds here)
export const uiOverlay: RegistryItem[] = [
	{
		name: 'dialog',
		type: 'ui',
		title: 'Dialog',
		description: 'Accessible modal dialog powered by Bits UI with Svelte fade/scale transitions',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/Dialog.svelte' }]
	},
	{
		name: 'slide-over-drawer',
		type: 'ui',
		title: 'SlideOverDrawer',
		description: 'Slide-over side drawer powered by Bits UI Dialog with Svelte fly transitions',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/SlideOverDrawer.svelte' }]
	},
	{
		name: 'popover',
		type: 'ui',
		title: 'Popover',
		description:
			'Floating panel anchored to a trigger, powered by Bits UI Popover with a Svelte fly transition',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/Popover.svelte' }]
	},
	{
		name: 'tooltip',
		type: 'ui',
		title: 'Tooltip',
		description:
			'Short hover and focus label with optional keyboard shortcut, powered by Bits UI Tooltip',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/Tooltip.svelte' }]
	},
	{
		name: 'hover-card',
		type: 'ui',
		title: 'HoverCard',
		description: 'Hover preview card for links and people, powered by Bits UI Link Preview',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/HoverCard.svelte' }]
	},
	{
		name: 'alert-dialog',
		type: 'ui',
		title: 'AlertDialog',
		description:
			'Confirmation alert dialog built on Bits UI AlertDialog with destructive and async loading states',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/AlertDialog.svelte' }]
	},
	{
		name: 'dropdown-menu',
		type: 'ui',
		title: 'DropdownMenu',
		description:
			'Action menu built on Bits UI DropdownMenu with groups, shortcuts, checkbox/radio items, and submenus',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/DropdownMenu.svelte' }]
	},
	{
		name: 'context-menu',
		type: 'ui',
		title: 'ContextMenu',
		description:
			'Right-click menu built on Bits UI ContextMenu with shortcuts, groups, checkbox/radio items, and submenus',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/ContextMenu.svelte' }]
	},
	{
		name: 'command',
		type: 'ui',
		title: 'Command',
		description:
			'Searchable command menu and keyboard launcher supporting inline and modal dialog modes, built on Bits UI Command',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/Command.svelte' }]
	}
];
