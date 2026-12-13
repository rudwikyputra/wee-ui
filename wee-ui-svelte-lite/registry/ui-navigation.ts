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
	}
];
