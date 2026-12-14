import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Avatar',
	slug: 'avatar',
	description:
		'A circular user portrait with automatic initials fallback, status dot, and overlapping group stacks.',
	category: 'display',
	tier: 'lite',
	registryItem: 'avatar',
	source: 'src/lib/components/ui/Avatar.svelte',
	importName: 'Avatar',
	bitsUi: 'https://bits-ui.com/docs/components/avatar',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'src',
			type: 'string',
			description: 'Image URL. Shows the fallback until loaded or when missing.'
		},
		{
			name: 'alt',
			type: 'string',
			default: "''",
			description: 'Accessible name for the image. Also used to derive fallback initials.'
		},
		{
			name: 'fallback',
			type: 'string',
			description:
				'Custom fallback text. When omitted, up to two initials are derived from alt, or a User icon is shown.'
		},
		{
			name: 'size',
			type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
			default: "'md'",
			description: 'Circle diameter and fallback text scale.'
		},
		{
			name: 'status',
			type: "'online' | 'offline' | 'busy' | 'away'",
			description: 'Optional corner status dot with a surface cutout ring.'
		},
		{
			name: 'delayMs',
			type: 'number',
			default: '0',
			description: 'Delay in milliseconds before swapping from the fallback to the loaded image.'
		},
		{
			name: 'loadingStatus',
			type: "'loading' | 'loaded' | 'error'",
			default: "'loading'",
			description: 'Current image loading state. Bindable: use bind:loadingStatus.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root element, merged with cn().'
		},
		{
			name: '...rest',
			type: 'Omit<AvatarRootProps, ...>',
			description: 'Any other attributes forwarded to Bits UI Avatar.Root.'
		}
	],
	events: [
		{
			name: 'onLoadingStatusChange',
			type: "(status: 'loading' | 'loaded' | 'error') => void",
			description: 'Called when the image loading state changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-status',
			type: "'loading' | 'loaded' | 'error'",
			description: 'Set by Bits UI on the root, image and fallback.'
		}
	],
	a11y: {
		aria: [
			'Pass alt with the person’s name so both the loaded image and fallback state share an accessible label.',
			'When the fallback is shown, visual initials and the User icon are hidden from screen readers whenever alt is provided.',
			'Status dots are decorative and paired with screen-reader labels (Online, Away, Busy, Offline).'
		],
		focus: 'Avatars are display elements and are not focusable on their own.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'pop-mint',
		'pop-amber',
		'pop-coral'
	],
	related: ['badge', 'card', 'table']
};
