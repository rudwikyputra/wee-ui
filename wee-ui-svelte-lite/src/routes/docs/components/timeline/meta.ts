import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Timeline',
	slug: 'timeline',
	description:
		'A vertical feed of chronological events with status indicators, icons, badges, and tabular timestamps.',
	category: 'display',
	tier: 'lite',
	registryItem: 'timeline',
	source: 'src/lib/components/ui/Timeline.svelte',
	importName: 'Timeline',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn', 'badge'],
	props: [
		{
			name: 'items',
			type: 'TimelineItem[]',
			required: true,
			description:
				'Ordered entries: { id, title, description?, timestamp?, status?, badge?, icon?, meta? }.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes on the root <ol> element, merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLOlAttributes',
			description: 'Any other attribute on the <ol> element, such as aria-label or id.'
		}
	],
	snippets: [
		{
			name: 'item',
			type: 'Snippet<[TimelineItem, number]>',
			description:
				'Custom body for each entry. Replaces the default title, badge, timestamp, description, and footer.'
		},
		{
			name: 'footer',
			type: 'Snippet<[TimelineItem]>',
			description: 'Extra markup rendered below the description inside the default entry layout.'
		}
	],
	dataAttributes: [
		{
			name: 'data-status',
			type: "'default' | 'violet' | 'mint' | 'amber' | 'coral' | 'sky'",
			description: 'Resolved status tone set on each <li> entry.'
		}
	],
	a11y: {
		aria: [
			'Renders a native ordered list (<ol>) so screen readers announce the total item count and sequence.',
			'Timestamps render inside semantic <time> elements.',
			'Decorative status dots, icon circles, and connecting hairlines carry aria-hidden="true".',
			'Pass aria-label on the root <ol> when a page contains multiple timelines.'
		],
		focus:
			'Timeline is a static display list and adds no tab stops unless interactive elements are placed inside item or footer snippets.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-mint',
		'pop-amber',
		'pop-coral',
		'pop-sky'
	],
	related: ['badge', 'card', 'separator']
};
