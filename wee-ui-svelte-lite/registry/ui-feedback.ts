import type { RegistryItem } from 'jsrepo/config';

// UI: feedback components (Fase 2 adds here)
export const uiFeedback: RegistryItem[] = [
	{
		name: 'toast',
		type: 'ui',
		title: 'Toast',
		description:
			'Stacked toast notifications powered by a Svelte 5 runes store with variants, actions, promises, and positions',
		categories: ['ui', 'feedback'],
		files: [
			{ path: 'src/lib/components/ui/Toast.svelte' },
			{ path: 'src/lib/components/ui/toast.svelte.ts' }
		]
	},
	{
		name: 'alert',
		type: 'ui',
		title: 'Alert',
		description:
			'Inline feedback banner with semantic pop color variants, optional title, dismiss button, and action slot',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/Alert.svelte' }]
	},
	{
		name: 'progress',
		type: 'ui',
		title: 'Progress',
		description:
			'Linear progress bar built on Bits UI Progress with determinate, indeterminate, percentage readout, and pop colors',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/Progress.svelte' }]
	},
	{
		name: 'spinner',
		type: 'ui',
		title: 'Spinner',
		description: 'Inline SVG loading spinner with reduced-motion pulse fallback and status label',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/Spinner.svelte' }]
	},
	{
		name: 'skeleton',
		type: 'ui',
		title: 'Skeleton',
		description: 'Pulsing layout placeholder with text, circle, and rect variants',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/Skeleton.svelte' }]
	},
	{
		name: 'empty-state',
		type: 'ui',
		title: 'EmptyState',
		description:
			'Centered empty state placeholder with circular icon badge, dashed surface, compact mode, and action snippet',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/EmptyState.svelte' }]
	},
	{
		name: 'banner',
		type: 'ui',
		title: 'Banner',
		description:
			'Top or inline announcement bar with info, promo, warning, and success variants plus dismissible support',
		categories: ['ui', 'feedback'],
		files: [{ path: 'src/lib/components/ui/Banner.svelte' }]
	}
];
