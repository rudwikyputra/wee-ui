import { defineConfig } from 'jsrepo/config';
import { distributed, repository } from 'jsrepo/outputs';
import { fs } from 'jsrepo/providers';

export default defineConfig({
	registry: {
		name: 'wee-ui-svelte-lite',
		version: '0.1.0',
		description: 'Playful Minimalism dashboard UI kit & blocks for Svelte 5 + Tailwind CSS v4',
		homepage: 'https://rudwikyputra.github.io/wee-ui/',
		repository: 'https://github.com/rudwikyputra/wee-ui',
		excludeDeps: ['svelte', '@sveltejs/kit', 'tailwindcss'],
		outputs: [repository(), distributed({ dir: './static/r' })],
		defaultPaths: {
			ui: 'src/lib/components/ui',
			blocks: 'src/lib/components/blocks',
			layout: 'src/lib/components/layout',
			utils: 'src/lib/utils',
			stores: 'src/lib/stores',
			config: 'src/lib/config',
			styles: 'src'
		},
		items: [
			{
				name: 'cn',
				type: 'utils',
				title: 'Class Merge Utility',
				description: 'clsx + tailwind-merge class merging helper',
				add: 'when-needed',
				files: [{ path: 'src/lib/utils/cn.ts' }]
			},
			{
				name: 'theme',
				type: 'stores',
				title: 'Theme State Store',
				description: 'Svelte 5 runes light/dark/system theme store with localStorage persistence',
				add: 'optionally-on-init',
				files: [{ path: 'src/lib/stores/theme.svelte.ts' }]
			},
			{
				name: 'tokens',
				type: 'styles',
				title: 'Playful Minimalism Theme Tokens',
				description:
					'Tailwind CSS v4 @theme & CSS variables for Light (Warm Paper) and Dark (Deep Charcoal)',
				add: 'optionally-on-init',
				files: [{ path: 'src/app.css' }]
			},
			{
				name: 'navigation',
				type: 'config',
				title: 'Navigation Config',
				description: 'Sidebar menu sections and page title metadata',
				add: 'when-needed',
				files: [{ path: 'src/lib/config/navigation.ts' }]
			},
			{
				name: 'button',
				type: 'ui',
				title: 'Button',
				description: 'Tactile button/anchor component with 5 variants and 4 sizes',
				categories: ['ui', 'primitives'],
				files: [{ path: 'src/lib/components/ui/Button.svelte' }]
			},
			{
				name: 'card',
				type: 'ui',
				title: 'Card',
				description: 'Layered surface card with 1px hairline border and optional hover state',
				categories: ['ui', 'primitives'],
				files: [{ path: 'src/lib/components/ui/Card.svelte' }]
			},
			{
				name: 'badge',
				type: 'ui',
				title: 'Badge',
				description: 'Status pill badge with Playful Minimalism accent colors and optional dot',
				categories: ['ui', 'primitives'],
				files: [{ path: 'src/lib/components/ui/Badge.svelte' }]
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
				name: 'dialog',
				type: 'ui',
				title: 'Dialog',
				description:
					'Accessible modal dialog powered by Bits UI with Svelte fade/scale transitions',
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
				name: 'table',
				type: 'ui',
				title: 'Table',
				description: 'Responsive table container with hairline borders and divide-y rows',
				categories: ['ui', 'data'],
				files: [{ path: 'src/lib/components/ui/Table.svelte' }]
			},
			{
				name: 'tabs',
				type: 'ui',
				title: 'Tabs',
				description: 'Segmented pill tabs built on Bits UI Tabs with optional badge counts',
				categories: ['ui', 'navigation'],
				files: [{ path: 'src/lib/components/ui/Tabs.svelte' }]
			},
			{
				name: 'kpi-sparkline',
				type: 'blocks',
				title: 'KpiSparkline',
				description:
					'KPI metric card with tabular-nums readout, delta badge, and LayerChart area sparkline',
				categories: ['blocks', 'charts'],
				files: [{ path: 'src/lib/components/blocks/KpiSparkline.svelte' }]
			},
			{
				name: 'revenue-chart',
				type: 'blocks',
				title: 'RevenueChart',
				description:
					'Multi-series Revenue vs Target LayerChart visualization with 7D/30D/12M timeframe tabs',
				categories: ['blocks', 'charts'],
				files: [{ path: 'src/lib/components/blocks/RevenueChart.svelte' }]
			},
			{
				name: 'activity-timeline',
				type: 'blocks',
				title: 'ActivityTimeline',
				description: 'Workspace activity feed with category filter pills and colored status dots',
				categories: ['blocks', 'feeds'],
				files: [{ path: 'src/lib/components/blocks/ActivityTimeline.svelte' }]
			},
			{
				name: 'recent-transactions',
				type: 'blocks',
				title: 'RecentTransactions',
				description:
					'Interactive invoice ledger table with status filter pills and row selection callback',
				categories: ['blocks', 'data'],
				files: [{ path: 'src/lib/components/blocks/RecentTransactions.svelte' }]
			},
			{
				name: 'command-palette',
				type: 'blocks',
				title: 'CommandPalette',
				description:
					'Keyboard-driven Cmd+K / Ctrl+K command launcher with instant search and grouping',
				categories: ['blocks', 'navigation'],
				files: [{ path: 'src/lib/components/blocks/CommandPalette.svelte' }]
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
				description:
					'Avatar dropdown menu built on Bits UI DropdownMenu with theme & command triggers',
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
		]
	},
	providers: [fs()]
});
