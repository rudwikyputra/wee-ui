import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Pagination',
	slug: 'pagination',
	description:
		'Page controls with ellipsis, compact mode, and an item range summary, built on Bits UI Pagination.',
	category: 'navigation',
	tier: 'lite',
	registryItem: 'pagination',
	source: 'src/lib/components/ui/Pagination.svelte',
	importName: 'Pagination',
	bitsUi: 'https://bits-ui.com/docs/components/pagination',
	dependencies: ['bits-ui', 'lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'count',
			type: 'number',
			required: true,
			description: 'Total number of items across all pages.'
		},
		{
			name: 'perPage',
			type: 'number',
			default: '10',
			description: 'Number of items shown per page.'
		},
		{
			name: 'page',
			type: 'number',
			default: '1',
			description: 'Active page number (1-indexed). Bindable: use bind:page.'
		},
		{
			name: 'siblingCount',
			type: 'number',
			default: '1',
			description: 'Number of page buttons shown before and after the current page.'
		},
		{
			name: 'compact',
			type: 'boolean',
			default: 'false',
			description:
				'Hides page number buttons and renders previous/next controls with a compact page counter.'
		},
		{
			name: 'showSummary',
			type: 'boolean',
			default: 'false',
			description: 'Displays the current item range summary (e.g. Showing 1–10 of 95).'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the root nav element, merged with cn().'
		}
	],
	events: [
		{
			name: 'onPageChange',
			type: '(page: number) => void',
			description: 'Called when the active page changes.'
		}
	],
	dataAttributes: [
		{
			name: 'data-selected',
			type: "''",
			description: 'Present on the active page button.'
		},
		{
			name: 'data-value',
			type: '`${number}`',
			description: 'The page number on each page button.'
		},
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'Orientation on the pagination root.'
		}
	],
	a11y: {
		keyboard: [
			{
				keys: ['Tab'],
				description: 'Moves focus between page buttons and previous/next controls.'
			},
			{
				keys: ['Enter'],
				description: 'Activates the focused page, previous, or next button.'
			},
			{
				keys: ['Space'],
				description: 'Activates the focused page, previous, or next button.'
			},
			{
				keys: ['←'],
				description: 'Moves focus to the previous enabled pagination trigger.'
			},
			{
				keys: ['→'],
				description: 'Moves focus to the next enabled pagination trigger.'
			},
			{
				keys: ['Home'],
				description: 'Moves focus to the first enabled pagination trigger.'
			},
			{
				keys: ['End'],
				description: 'Moves focus to the last enabled pagination trigger.'
			}
		],
		aria: [
			'Wrapped in a <nav aria-label="Pagination"> landmark for screen reader navigation.',
			'Page buttons include aria-label="Page N" from Bits UI and aria-current="page" on the active page.',
			'Previous and next buttons include descriptive aria-label attributes and disable at range bounds.'
		],
		focus:
			'Disabled previous or next buttons are skipped by arrow-key navigation. A 2px focus ring shows on keyboard focus (focus-visible).'
	},
	tokens: [
		'primary',
		'primary-foreground',
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground'
	],
	related: ['table', 'breadcrumb', 'tabs']
};
