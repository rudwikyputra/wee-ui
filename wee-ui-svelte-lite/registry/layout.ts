import type { RegistryItem } from 'jsrepo/config';

// Layout: app shell pieces
export const layout: RegistryItem[] = [
	{
		name: 'theme-switcher',
		type: 'layout',
		title: 'ThemeSwitcher',
		description: 'Tactile light/dark theme toggle button synced with theme store',
		categories: ['layout'],
		files: [{ path: 'src/lib/components/layout/ThemeSwitcher.svelte' }]
	},
	{
		name: 'user-menu',
		type: 'layout',
		title: 'UserMenu',
		description: 'Avatar dropdown menu built on Bits UI DropdownMenu with theme & command triggers',
		categories: ['layout'],
		files: [{ path: 'src/lib/components/layout/UserMenu.svelte' }]
	},
	{
		name: 'app-sidebar',
		type: 'layout',
		title: 'AppSidebar',
		description: 'Collapsible desktop sidebar (240px/64px) and animated mobile drawer',
		categories: ['layout', 'navigation'],
		files: [{ path: 'src/lib/components/layout/AppSidebar.svelte' }]
	},
	{
		name: 'top-navbar',
		type: 'layout',
		title: 'TopNavbar',
		description:
			'Sticky 56px header bar with breadcrumb, Cmd+K trigger, notification menu, and UserMenu',
		categories: ['layout', 'navigation'],
		files: [{ path: 'src/lib/components/layout/TopNavbar.svelte' }]
	}
];
