import type { RegistryItem } from 'jsrepo/config';

// Layout: app shell pieces
export const layout: RegistryItem[] = [
	{
		name: 'wee-brand',
		type: 'layout',
		title: 'WeeBrand',
		description:
			'Wave Spark icon and Floating Superscript horizontal wordmark with automatic light/dark switching',
		categories: ['layout', 'brand'],
		files: [
			{ path: 'src/lib/components/layout/WeeBrand.svelte' },
			{ path: 'src/lib/assets/brand/wee-icon-dark.svg' },
			{ path: 'src/lib/assets/brand/wee-icon-light.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-dark.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-light.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-lite-dark.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-lite-light.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-pro-dark.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-pro-light.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-saas-dark.svg' },
			{ path: 'src/lib/assets/brand/wee-ui-saas-light.svg' }
		]
	},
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
