import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'ScrollArea',
	slug: 'scroll-area',
	description: 'A custom scrollable container with theme-aware scrollbars built on Bits UI.',
	category: 'display',
	tier: 'lite',
	registryItem: 'scroll-area',
	source: 'src/lib/components/ui/ScrollArea.svelte',
	importName: 'ScrollArea',
	bitsUi: 'https://bits-ui.com/docs/components/scroll-area',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'orientation',
			type: "'vertical' | 'horizontal' | 'both'",
			default: "'vertical'",
			description: 'Which axes can scroll and render custom scrollbars.'
		},
		{
			name: 'type',
			type: "'hover' | 'scroll' | 'auto' | 'always'",
			default: "'hover'",
			description: 'Controls when scrollbars appear.'
		},
		{
			name: 'scrollHideDelay',
			type: 'number',
			default: '600',
			description:
				'Milliseconds before hiding scrollbars after leaving or stopping scroll (hover and scroll types).'
		},
		{
			name: 'viewportClass',
			type: 'string',
			description: 'Extra classes for the inner viewport container, merged with cn().'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root container, merged with cn().'
		},
		{
			name: '...rest',
			type: 'Omit<ScrollAreaRootProps, ...>',
			description: 'Any other attributes forwarded to Bits UI ScrollArea.Root, such as dir or id.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'Scrollable content.' }],
	dataAttributes: [
		{
			name: 'data-orientation',
			type: "'vertical' | 'horizontal'",
			description: 'Set by Bits UI on each scrollbar.'
		},
		{
			name: 'data-state',
			type: "'visible' | 'hidden'",
			description: 'Set by Bits UI on each scrollbar (for hover, scroll, auto) and thumb.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['↑'], description: 'Scrolls up when focus is inside the viewport.' },
			{ keys: ['↓'], description: 'Scrolls down when focus is inside the viewport.' },
			{ keys: ['←'], description: 'Scrolls left when horizontal scrolling is enabled.' },
			{ keys: ['→'], description: 'Scrolls right when horizontal scrolling is enabled.' },
			{ keys: ['PageUp'], description: 'Scrolls up by one viewport height.' },
			{ keys: ['PageDown'], description: 'Scrolls down by one viewport height.' },
			{ keys: ['Home'], description: 'Scrolls to the start of the scrollable area.' },
			{ keys: ['End'], description: 'Scrolls to the end of the scrollable area.' }
		],
		aria: [
			'Native browser scrollbars are hidden via CSS while preserving native wheel, touch and keyboard scrolling inside the viewport.',
			'Custom scrollbar tracks and thumbs are pointer controls, so keep interactive elements inside the content reachable with Tab.'
		],
		focus:
			'The viewport is not in the Tab order by default. Focus moves directly to interactive controls inside the content, and standard scroll keys scroll the viewport when focus is inside.'
	},
	tokens: ['border', 'muted-foreground'],
	related: ['card', 'table', 'separator']
};
