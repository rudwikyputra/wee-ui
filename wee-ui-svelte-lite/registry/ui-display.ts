import type { RegistryItem } from 'jsrepo/config';

// UI: data display components (Fase 3 adds here)
export const uiDisplay: RegistryItem[] = [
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
		name: 'table',
		type: 'ui',
		title: 'Table',
		description: 'Responsive table container with hairline borders and divide-y rows',
		categories: ['ui', 'data'],
		files: [{ path: 'src/lib/components/ui/Table.svelte' }]
	},
	{
		name: 'code-block',
		type: 'ui',
		title: 'CodeBlock',
		description: 'Code panel with file name header, copy button and light/dark token colors',
		categories: ['ui', 'data'],
		files: [{ path: 'src/lib/components/ui/CodeBlock.svelte' }]
	},
	{
		name: 'kbd',
		type: 'ui',
		title: 'Kbd',
		description: 'Keyboard key hint for shortcuts like Cmd+K',
		categories: ['ui', 'data'],
		files: [{ path: 'src/lib/components/ui/Kbd.svelte' }]
	},
	{
		name: 'separator',
		type: 'ui',
		title: 'Separator',
		description: 'Hairline divider, horizontal or vertical, with an optional label in the middle',
		categories: ['ui', 'primitives'],
		files: [{ path: 'src/lib/components/ui/Separator.svelte' }]
	},
	{
		name: 'avatar',
		type: 'ui',
		title: 'Avatar',
		description:
			'Circular user portrait with initials fallback, status dot, and overlapping AvatarGroup stack built on Bits UI Avatar',
		categories: ['ui', 'display'],
		files: [
			{ path: 'src/lib/components/ui/Avatar.svelte' },
			{ path: 'src/lib/components/ui/AvatarGroup.svelte' }
		]
	},
	{
		name: 'scroll-area',
		type: 'ui',
		title: 'ScrollArea',
		description:
			'Custom scrollable container with sleek theme-aware vertical and horizontal scrollbars',
		categories: ['ui', 'display'],
		files: [{ path: 'src/lib/components/ui/ScrollArea.svelte' }]
	},
	{
		name: 'timeline',
		type: 'ui',
		title: 'Timeline',
		description:
			'Vertical event feed with status indicators, icon circles, badges, and tabular-nums timestamps',
		categories: ['ui', 'display'],
		files: [{ path: 'src/lib/components/ui/Timeline.svelte' }]
	},
	{
		name: 'chart',
		type: 'ui',
		title: 'Chart',
		description:
			'Responsive line, bar, area, and sparkline charts powered by LayerChart v2 with Wee UI tokens and themed tooltips',
		categories: ['ui', 'charts'],
		files: [{ path: 'src/lib/components/ui/Chart.svelte' }]
	},
	{
		name: 'stat-card',
		type: 'ui',
		title: 'StatCard',
		description:
			'Lightweight KPI metric card with tabular-nums value, trend delta badge, and optional icon',
		categories: ['ui', 'display'],
		files: [{ path: 'src/lib/components/ui/StatCard.svelte' }]
	},
	{
		name: 'status-dot',
		type: 'ui',
		title: 'StatusDot',
		description:
			'Live/online/degraded status indicator dot with semantic variants, sizes, and optional pulse animation',
		categories: ['ui', 'display'],
		files: [{ path: 'src/lib/components/ui/StatusDot.svelte' }]
	}
];
