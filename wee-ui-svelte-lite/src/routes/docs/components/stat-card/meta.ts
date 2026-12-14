import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'StatCard',
	slug: 'stat-card',
	description:
		'A lightweight KPI card displaying a metric value, trend delta, description and optional icon without a chart.',
	category: 'display',
	tier: 'lite',
	registryItem: 'stat-card',
	source: 'src/lib/components/ui/StatCard.svelte',
	importName: 'StatCard',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'title',
			type: 'string',
			required: true,
			description: 'Metric label shown at the top of the card.'
		},
		{
			name: 'value',
			type: 'string | number',
			required: true,
			description: 'Primary KPI figure, rendered with font-mono tabular-nums.'
		},
		{
			name: 'delta',
			type: 'string',
			description: 'Optional change indicator, for example "+12.5%".'
		},
		{
			name: 'trend',
			type: "'up' | 'down' | 'neutral'",
			default: "'neutral'",
			description: 'Controls the delta badge color and trend icon.'
		},
		{
			name: 'description',
			type: 'string',
			description: 'Supporting context shown below the metric value.'
		},
		{
			name: 'hoverable',
			type: 'boolean',
			default: 'false',
			description: 'Tints the border and surface on hover.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute on the root element, such as id or role.'
		}
	],
	snippets: [
		{
			name: 'icon',
			type: 'Snippet',
			description: 'Optional icon rendered in a subtle badge on the top-right.'
		},
		{
			name: 'children',
			type: 'Snippet',
			description: 'Optional extra content rendered below the description.'
		}
	],
	a11y: {
		aria: [
			'Renders a plain <div> with no implicit role. Group multiple StatCards inside a <section> or list with a heading.',
			'Both the optional card icon and the trend icon are aria-hidden; use clear delta text like "+12.5%" or "-3.2%" so direction is not conveyed by color alone.'
		]
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-mint',
		'pop-coral'
	],
	related: ['card', 'badge', 'chart']
};
