import type { RegistryItem } from 'jsrepo/config';

// UI: navigation components (Fase 3 adds here)
export const uiNavigation: RegistryItem[] = [
	{
		name: 'tabs',
		type: 'ui',
		title: 'Tabs',
		description: 'Segmented pill tabs built on Bits UI Tabs with optional badge counts',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Tabs.svelte' }]
	},
	{
		name: 'accordion',
		type: 'ui',
		title: 'Accordion',
		description:
			'Stacked sections that open and close, single or multiple, built on Bits UI Accordion',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Accordion.svelte' }]
	},
	{
		name: 'collapsible',
		type: 'ui',
		title: 'Collapsible',
		description: 'One area that opens and closes with a slide, built on Bits UI Collapsible',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Collapsible.svelte' }]
	}
];
