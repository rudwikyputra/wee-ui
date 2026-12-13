import type { RegistryItem } from 'jsrepo/config';

// UI: overlay components (Fase 2 adds here)
export const uiOverlay: RegistryItem[] = [
	{
		name: 'dialog',
		type: 'ui',
		title: 'Dialog',
		description: 'Accessible modal dialog powered by Bits UI with Svelte fade/scale transitions',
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
		name: 'popover',
		type: 'ui',
		title: 'Popover',
		description:
			'Floating panel anchored to a trigger, powered by Bits UI Popover with a Svelte fly transition',
		categories: ['ui', 'overlays'],
		files: [{ path: 'src/lib/components/ui/Popover.svelte' }]
	}
];
