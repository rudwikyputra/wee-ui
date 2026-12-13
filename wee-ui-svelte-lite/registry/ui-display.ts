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
	}
];
