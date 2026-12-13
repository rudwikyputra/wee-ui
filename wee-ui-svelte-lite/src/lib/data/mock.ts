export interface MockUserProfile {
	name: string;
	email: string;
	role: string;
	initials: string;
}

export const currentUser: MockUserProfile = {
	name: 'Rudwiky Putra',
	email: 'rudwiky@weeui.dev',
	role: 'Founder · Pro Plan',
	initials: 'RP'
};

export interface MockNotificationItem {
	id: string;
	title: string;
	description: string;
	timestamp: string;
	unread: boolean;
	tone: 'mint' | 'violet' | 'amber';
}

export const notifications: MockNotificationItem[] = [
	{
		id: 'notif-1',
		title: 'Agency Annual renewal settled',
		description: 'Northstar Studio renewed 12 workspace seats for $1,490.00.',
		timestamp: '4m ago',
		unread: true,
		tone: 'mint'
	},
	{
		id: 'notif-2',
		title: '30-day conversion milestone',
		description: 'Trial-to-paid conversion reached 5.24%, up +1.4% from last cycle.',
		timestamp: '1h ago',
		unread: true,
		tone: 'violet'
	},
	{
		id: 'notif-3',
		title: 'ACH payout awaiting settlement',
		description: 'Invoice TXN-9047 for Kestrel Labs is queued for bank clearing.',
		timestamp: '3h ago',
		unread: false,
		tone: 'amber'
	}
];

export interface MockKpiMetric {
	id: string;
	label: string;
	value: string;
	delta: string;
	trend: 'up' | 'down' | 'neutral';
	accent: 'violet' | 'mint' | 'amber' | 'sky';
	subtitle: string;
	data: { label: string; value: number }[];
}

export const kpiMetrics: MockKpiMetric[] = [
	{
		id: 'monthly-revenue',
		label: 'Monthly Revenue',
		value: '$48,920',
		delta: '+18.4%',
		trend: 'up',
		accent: 'mint',
		subtitle: 'vs. $41,310 last month',
		data: [
			{ label: 'Jan', value: 34600 },
			{ label: 'Feb', value: 35900 },
			{ label: 'Mar', value: 37200 },
			{ label: 'Apr', value: 38100 },
			{ label: 'May', value: 39400 },
			{ label: 'Jun', value: 40200 },
			{ label: 'Jul', value: 41100 },
			{ label: 'Aug', value: 41800 },
			{ label: 'Sep', value: 42900 },
			{ label: 'Oct', value: 43800 },
			{ label: 'Nov', value: 41310 },
			{ label: 'Dec', value: 48920 }
		]
	},
	{
		id: 'active-workspaces',
		label: 'Active Workspaces',
		value: '3,842',
		delta: '+12.1%',
		trend: 'up',
		accent: 'sky',
		subtitle: '412 new this month',
		data: [
			{ label: 'Jan', value: 2180 },
			{ label: 'Feb', value: 2295 },
			{ label: 'Mar', value: 2410 },
			{ label: 'Apr', value: 2530 },
			{ label: 'May', value: 2680 },
			{ label: 'Jun', value: 2790 },
			{ label: 'Jul', value: 2920 },
			{ label: 'Aug', value: 3045 },
			{ label: 'Sep', value: 3180 },
			{ label: 'Oct', value: 3295 },
			{ label: 'Nov', value: 3430 },
			{ label: 'Dec', value: 3842 }
		]
	},
	{
		id: 'conversion-rate',
		label: 'Conversion Rate',
		value: '5.24%',
		delta: '+1.4%',
		trend: 'up',
		accent: 'violet',
		subtitle: 'Trial to paid (30d)',
		data: [
			{ label: 'Jan', value: 3.42 },
			{ label: 'Feb', value: 3.55 },
			{ label: 'Mar', value: 3.71 },
			{ label: 'Apr', value: 3.68 },
			{ label: 'May', value: 3.92 },
			{ label: 'Jun', value: 4.08 },
			{ label: 'Jul', value: 4.21 },
			{ label: 'Aug', value: 4.35 },
			{ label: 'Sep', value: 4.54 },
			{ label: 'Oct', value: 4.72 },
			{ label: 'Nov', value: 4.86 },
			{ label: 'Dec', value: 5.24 }
		]
	},
	{
		id: 'net-churn',
		label: 'Net Churn',
		value: '0.94%',
		delta: '-0.4%',
		trend: 'down',
		accent: 'amber',
		subtitle: 'Well below 2.0% goal',
		data: [
			{ label: 'Jan', value: 1.62 },
			{ label: 'Feb', value: 1.58 },
			{ label: 'Mar', value: 1.49 },
			{ label: 'Apr', value: 1.52 },
			{ label: 'May', value: 1.41 },
			{ label: 'Jun', value: 1.35 },
			{ label: 'Jul', value: 1.28 },
			{ label: 'Aug', value: 1.24 },
			{ label: 'Sep', value: 1.18 },
			{ label: 'Oct', value: 1.12 },
			{ label: 'Nov', value: 1.04 },
			{ label: 'Dec', value: 0.94 }
		]
	}
];

export interface MockRevenuePoint {
	label: string;
	revenue: number;
	target: number;
	orders: number;
}

export const revenueSeries: {
	'7d': MockRevenuePoint[];
	'30d': MockRevenuePoint[];
	'12m': MockRevenuePoint[];
} = {
	'7d': [
		{ label: 'Mon', revenue: 1580, target: 1500, orders: 16 },
		{ label: 'Tue', revenue: 1840, target: 1650, orders: 19 },
		{ label: 'Wed', revenue: 1790, target: 1700, orders: 18 },
		{ label: 'Thu', revenue: 2050, target: 1850, orders: 22 },
		{ label: 'Fri', revenue: 2290, target: 2000, orders: 24 },
		{ label: 'Sat', revenue: 1640, target: 1600, orders: 15 },
		{ label: 'Sun', revenue: 1520, target: 1500, orders: 14 }
	],
	'30d': [
		{ label: 'D01', revenue: 3420, target: 3300, orders: 29 },
		{ label: 'D03', revenue: 3680, target: 3450, orders: 31 },
		{ label: 'D06', revenue: 3810, target: 3600, orders: 33 },
		{ label: 'D09', revenue: 3940, target: 3750, orders: 34 },
		{ label: 'D12', revenue: 4090, target: 3800, orders: 36 },
		{ label: 'D15', revenue: 4120, target: 3900, orders: 37 },
		{ label: 'D18', revenue: 3980, target: 3950, orders: 35 },
		{ label: 'D21', revenue: 4250, target: 4050, orders: 39 },
		{ label: 'D24', revenue: 4380, target: 4150, orders: 41 },
		{ label: 'D27', revenue: 4210, target: 4200, orders: 38 },
		{ label: 'D29', revenue: 4490, target: 4300, orders: 43 },
		{ label: 'D30', revenue: 4550, target: 4400, orders: 45 }
	],
	'12m': [
		{ label: 'Jan', revenue: 34600, target: 33000, orders: 284 },
		{ label: 'Feb', revenue: 35900, target: 34500, orders: 296 },
		{ label: 'Mar', revenue: 37200, target: 36000, orders: 312 },
		{ label: 'Apr', revenue: 38100, target: 37000, orders: 319 },
		{ label: 'May', revenue: 39400, target: 38000, orders: 331 },
		{ label: 'Jun', revenue: 40200, target: 39000, orders: 338 },
		{ label: 'Jul', revenue: 41100, target: 40000, orders: 347 },
		{ label: 'Aug', revenue: 41800, target: 40800, orders: 354 },
		{ label: 'Sep', revenue: 42900, target: 41500, orders: 366 },
		{ label: 'Oct', revenue: 43800, target: 42500, orders: 375 },
		{ label: 'Nov', revenue: 41310, target: 43200, orders: 352 },
		{ label: 'Dec', revenue: 48920, target: 45000, orders: 418 }
	]
};

export type MockTransactionStatus = 'paid' | 'pending' | 'refunded';

export interface MockTransactionRow {
	id: string;
	customer: string;
	email: string;
	company: string;
	plan: string;
	amount: number;
	status: MockTransactionStatus;
	method: string;
	date: string;
	notes: string;
}

export const recentTransactions: MockTransactionRow[] = [
	{
		id: 'TXN-9048',
		customer: 'Maya Lin',
		email: 'maya@northstar.studio',
		company: 'Northstar Studio',
		plan: 'Agency Annual',
		amount: 1490,
		status: 'paid',
		method: 'Visa •••• 4242',
		date: '2026-12-13 09:42',
		notes:
			'Annual renewal for 12 design workspace seats. Receipt emailed to billing@northstar.studio.'
	},
	{
		id: 'TXN-9047',
		customer: 'Daniel Vance',
		email: 'daniel@kestrellabs.io',
		company: 'Kestrel Labs',
		plan: 'Team Seat Add-on',
		amount: 240,
		status: 'pending',
		method: 'ACH Transfer',
		date: '2026-12-13 08:15',
		notes:
			'Added 4 engineering seats to existing Pro workspace. Bank settlement expected within 24 hours.'
	},
	{
		id: 'TXN-9046',
		customer: 'Clara Moreau',
		email: 'clara@atelier-moreau.fr',
		company: 'Atelier Moreau',
		plan: 'Pro Monthly',
		amount: 199,
		status: 'paid',
		method: 'Stripe Link',
		date: '2026-12-12 19:28',
		notes: 'Monthly Pro subscription renewal. Includes custom domain and webhook audit logs.'
	},
	{
		id: 'TXN-9045',
		customer: 'Kenji Takahashi',
		email: 'kenji@sorapay.jp',
		company: 'SoraPay',
		plan: 'Pro Monthly',
		amount: 199,
		status: 'paid',
		method: 'Mastercard •••• 8819',
		date: '2026-12-12 14:51',
		notes:
			'Upgraded from Starter after 14-day workspace trial. Promo code WEE2026 applied at checkout.'
	},
	{
		id: 'TXN-9044',
		customer: 'Hannah Brooks',
		email: 'hannah@vervecloud.co',
		company: 'Verve Cloud',
		plan: 'Starter',
		amount: 49,
		status: 'refunded',
		method: 'Visa •••• 4242',
		date: '2026-12-11 17:04',
		notes:
			'Duplicate checkout refunded in full at customer request; primary workspace remains active.'
	},
	{
		id: 'TXN-9043',
		customer: 'Mateo Alvarez',
		email: 'mateo@solsticehq.com',
		company: 'Solstice HQ',
		plan: 'Agency Annual',
		amount: 1490,
		status: 'paid',
		method: 'ACH Transfer',
		date: '2026-12-11 11:36',
		notes: 'Enterprise onboarding package cleared via ACH. Dedicated support channel provisioned.'
	},
	{
		id: 'TXN-9042',
		customer: 'Nadia Kusuma',
		email: 'nadia@arunadata.id',
		company: 'Aruna Data',
		plan: 'Team Seat Add-on',
		amount: 149,
		status: 'pending',
		method: 'Mastercard •••• 8819',
		date: '2026-12-10 16:09',
		notes: 'Awaiting 3D Secure issuer confirmation for 3 analyst seats added by workspace admin.'
	},
	{
		id: 'TXN-9041',
		customer: "Liam O'Connor",
		email: 'liam@harborline.dev',
		company: 'Harborline Dev',
		plan: 'Starter',
		amount: 49,
		status: 'paid',
		method: 'Stripe Link',
		date: '2026-12-10 09:20',
		notes: 'Initial Starter plan activation with automated VAT invoice attached.'
	}
];

export interface MockActivityItem {
	id: string;
	title: string;
	description: string;
	actor: string;
	actorInitials: string;
	timestamp: string;
	status: 'violet' | 'mint' | 'amber' | 'coral' | 'sky';
	category: 'billing' | 'system' | 'team';
	meta?: string;
}

export const activityFeed: MockActivityItem[] = [
	{
		id: 'act-1',
		title: 'Agency Annual payment captured',
		description: 'Northstar Studio settled invoice TXN-9048 via Visa •••• 4242.',
		actor: 'Maya Lin',
		actorInitials: 'ML',
		timestamp: '14m ago',
		status: 'mint',
		category: 'billing',
		meta: '$1,490.00'
	},
	{
		id: 'act-2',
		title: 'Invited 3 members to Analytics',
		description: 'Rudwiky Putra granted viewer access to the Q4 Revenue overview.',
		actor: 'Rudwiky Putra',
		actorInitials: 'RP',
		timestamp: '42m ago',
		status: 'violet',
		category: 'team',
		meta: '3 seats'
	},
	{
		id: 'act-3',
		title: 'Telemetry pipeline v2.4 deployed',
		description: 'Zero-downtime rollout completed for real-time sparkline aggregation.',
		actor: 'Wee System',
		actorInitials: 'WS',
		timestamp: '2h ago',
		status: 'sky',
		category: 'system',
		meta: '99.98% uptime'
	},
	{
		id: 'act-4',
		title: 'Duplicate invoice refunded',
		description: 'Issued full refund on TXN-9044 for Verve Cloud without workspace interruption.',
		actor: 'Hannah Brooks',
		actorInitials: 'HB',
		timestamp: '5h ago',
		status: 'coral',
		category: 'billing',
		meta: '-$49.00'
	},
	{
		id: 'act-5',
		title: 'Workspace permissions updated',
		description: 'Nadia Kusuma promoted two billing analysts to manage seat add-ons.',
		actor: 'Nadia Kusuma',
		actorInitials: 'NK',
		timestamp: 'Yesterday',
		status: 'amber',
		category: 'team',
		meta: 'Aruna Data'
	},
	{
		id: 'act-6',
		title: 'Webhook delivery SLA verified',
		description: 'Stripe billing events processed with 38ms median latency over 24h.',
		actor: 'Edge Monitor',
		actorInitials: 'EM',
		timestamp: '2d ago',
		status: 'mint',
		category: 'system',
		meta: '38ms p50'
	}
];

export interface MockCommandItem {
	id: string;
	label: string;
	description?: string;
	group: string;
	shortcut?: string;
	badge?: string;
	disabled?: boolean;
	icon?:
		| 'dashboard'
		| 'users'
		| 'billing'
		| 'settings'
		| 'sun'
		| 'moon'
		| 'plus'
		| 'download'
		| 'sparkles';
}

export const commandItems: MockCommandItem[] = [
	{
		id: 'nav-overview',
		label: 'Overview',
		description: 'Jump to live SaaS metrics, charts, and activity',
		group: 'Navigation',
		shortcut: 'G O',
		icon: 'dashboard'
	},
	{
		id: 'nav-components',
		label: 'Components',
		description: 'Interactive preview of Wee UI primitives and design tokens',
		group: 'Navigation',
		shortcut: 'G C',
		icon: 'sparkles'
	},
	{
		id: 'nav-customers',
		label: 'Customers',
		description: 'Workspace directory and cohort retention',
		group: 'Navigation',
		badge: 'Pro',
		disabled: true,
		icon: 'users'
	},
	{
		id: 'nav-billing',
		label: 'Billing',
		description: 'Subscriptions, invoices, and payout schedules',
		group: 'Navigation',
		badge: 'Pro',
		disabled: true,
		icon: 'billing'
	},
	{
		id: 'nav-settings',
		label: 'Settings',
		description: 'Team roles, API keys, and webhook endpoints',
		group: 'Navigation',
		badge: 'Pro',
		disabled: true,
		icon: 'settings'
	},
	{
		id: 'action-new-report',
		label: 'New Analytics Report',
		description: 'Generate a fresh executive summary snapshot',
		group: 'Quick Actions',
		shortcut: 'N',
		icon: 'plus'
	},
	{
		id: 'action-export-csv',
		label: 'Export Transactions CSV',
		description: 'Download recent invoice ledger as CSV',
		group: 'Quick Actions',
		icon: 'download'
	},
	{
		id: 'toggle-theme',
		label: 'Toggle Light / Dark Theme',
		description: 'Switch between Warm Paper and Deep Charcoal',
		group: 'Appearance',
		shortcut: 'T',
		icon: 'sparkles'
	}
];
