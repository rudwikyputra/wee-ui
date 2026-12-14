import type { RegistryItem } from 'jsrepo/config';

// Blocks: composed dashboard sections
export const blocks: RegistryItem[] = [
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
		description: 'Keyboard-driven Cmd+K / Ctrl+K command launcher with instant search and grouping',
		categories: ['blocks', 'navigation'],
		files: [{ path: 'src/lib/components/blocks/CommandPalette.svelte' }]
	},
	{
		name: 'login',
		type: 'blocks',
		title: 'LoginSimple',
		description:
			'Centered and split authentication form block with client-side validation, password visibility toggle, and loading/error states',
		categories: ['blocks', 'auth'],
		files: [{ path: 'src/lib/components/blocks/LoginSimple.svelte' }]
	},
	{
		name: 'register-simple',
		type: 'blocks',
		title: 'RegisterSimple',
		description:
			'Centered and split sign-up form block with password confirmation, terms checkbox, and social sign-up support',
		categories: ['blocks', 'auth'],
		files: [{ path: 'src/lib/components/blocks/RegisterSimple.svelte' }]
	},
	{
		name: 'forgot-password',
		type: 'blocks',
		title: 'ForgotPassword',
		description:
			'Password reset request card with email validation, loading/error states, and sent confirmation view',
		categories: ['blocks', 'auth'],
		files: [{ path: 'src/lib/components/blocks/ForgotPassword.svelte' }]
	},
	{
		name: 'notification-popover',
		type: 'blocks',
		title: 'NotificationPopover',
		description:
			'Header notification bell trigger and popover feed with unread badge, timestamps, and mark-all-read action',
		categories: ['blocks', 'navigation'],
		files: [{ path: 'src/lib/components/blocks/NotificationPopover.svelte' }]
	},
	{
		name: 'error-state',
		type: 'blocks',
		title: 'ErrorState',
		description:
			'Playful Minimalism 404/403/500 error state block with status badge, description, and action buttons',
		categories: ['blocks', 'feedback'],
		files: [{ path: 'src/lib/components/blocks/ErrorState.svelte' }]
	}
];
