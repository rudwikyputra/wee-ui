export type NavIconName =
	'layout-dashboard' | 'blocks' | 'book-open' | 'users' | 'credit-card' | 'settings';

export interface NavItem {
	title: string;
	href: string;
	icon: NavIconName;
	badge?: string;
	disabled?: boolean;
}

export interface NavSection {
	label: string;
	items: NavItem[];
}

export const navigationSections: NavSection[] = [
	{
		label: 'Workspace',
		items: [
			{
				title: 'Overview',
				href: '/',
				icon: 'layout-dashboard'
			},
			{
				title: 'Components',
				href: '/components',
				icon: 'blocks'
			},
			{
				title: 'Docs',
				href: '/docs',
				icon: 'book-open'
			},
			{
				title: 'Customers',
				href: '/customers',
				icon: 'users',
				badge: 'Pro',
				disabled: true
			},
			{
				title: 'Billing',
				href: '/billing',
				icon: 'credit-card',
				badge: 'Pro',
				disabled: true
			},
			{
				title: 'Settings',
				href: '/settings',
				icon: 'settings',
				badge: 'Pro',
				disabled: true
			}
		]
	}
];

export const pageTitles: Record<string, string> = {
	'/': 'Overview',
	'/components': 'Components',
	'/customers': 'Customers',
	'/billing': 'Billing',
	'/settings': 'Settings'
};
