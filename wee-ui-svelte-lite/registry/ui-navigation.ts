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
	},
	{
		name: 'breadcrumb',
		type: 'ui',
		title: 'Breadcrumb',
		description:
			'Navigation trail with icons, custom separators, maxItems ellipsis collapsing, and Bits UI DropdownMenu support',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Breadcrumb.svelte' }]
	},
	{
		name: 'pagination',
		type: 'ui',
		title: 'Pagination',
		description:
			'Page controls with ellipsis, compact mode, and item range summary, built on Bits UI Pagination',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Pagination.svelte' }]
	},
	{
		name: 'stepper',
		type: 'ui',
		title: 'Stepper',
		description: 'Step-by-step progress indicator for multi-stage flows, horizontal or vertical',
		categories: ['ui', 'navigation'],
		files: [{ path: 'src/lib/components/ui/Stepper.svelte' }]
	}
];
