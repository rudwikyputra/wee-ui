import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Banner',
	slug: 'banner',
	description:
		'A compact top or inline announcement bar for releases, promos, maintenance notices and status updates.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'banner',
	source: 'src/lib/components/ui/Banner.svelte',
	importName: 'Banner',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'info' | 'promo' | 'warning' | 'success'",
			default: "'info'",
			description:
				'Visual tone. Sky for info, primary for promo, amber for warning, mint for success.'
		},
		{
			name: 'dismissible',
			type: 'boolean',
			default: 'false',
			description: 'Shows a close button on the right side of the bar.'
		},
		{
			name: 'open',
			type: 'boolean',
			default: 'true',
			description: 'Whether the banner is visible. Bindable: use bind:open.'
		},
		{
			name: 'onDismiss',
			type: '() => void',
			description: 'Called when the user clicks the dismiss button.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute on the root element, such as role or aria-label.'
		}
	],
	snippets: [
		{ name: 'children', type: 'Snippet', description: 'Announcement text or inline content.' },
		{ name: 'icon', type: 'Snippet', description: 'Replaces the default variant icon.' },
		{
			name: 'action',
			type: 'Snippet',
			description: 'Action button or link rendered inline beside the message.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus to action links/buttons or the dismiss button.'
			},
			{ keys: ['Enter'], description: 'Activates the dismiss button when focused.' },
			{ keys: ['Space'], description: 'Activates the dismiss button when focused.' }
		],
		aria: [
			'Uses role="region" by default for announcement bars, and role="status" for warning.',
			'Override the role or add aria-label through ...rest when placing multiple banners on one page.',
			'Default and custom icons sit inside an aria-hidden wrapper, and the dismiss button is labelled "Dismiss banner".'
		],
		focus:
			'Banners do not steal focus on mount. When dismissible is true, the close button sits in natural tab order with a 2px keyboard focus ring.'
	},
	tokens: ['foreground', 'muted-foreground', 'primary', 'pop-sky', 'pop-amber', 'pop-mint'],
	related: ['alert', 'toast', 'badge']
};
