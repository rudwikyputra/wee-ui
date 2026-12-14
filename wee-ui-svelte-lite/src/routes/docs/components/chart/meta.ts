import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Chart',
	slug: 'chart',
	description:
		'Responsive line, bar, area, and sparkline visualizations powered by LayerChart v2 with Wee UI tokens, legend pills, and themed tooltips.',
	category: 'display',
	tier: 'lite',
	registryItem: 'chart',
	source: 'src/lib/components/ui/Chart.svelte',
	importName: 'Chart',
	dependencies: ['layerchart', 'd3-shape', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'type',
			type: "'line' | 'bar' | 'area' | 'sparkline'",
			default: "'area'",
			description: 'Chart variant to render.'
		},
		{
			name: 'data',
			type: 'readonly T[]',
			required: true,
			description: 'Array of data points (generic T extends object).'
		},
		{
			name: 'x',
			type: 'string',
			default: "'label'",
			description: 'Property name on each datum used for the horizontal axis.'
		},
		{
			name: 'series',
			type: 'ChartSeries[]',
			default: "[{ key: 'default', label: 'Value', value: 'value', color: 'violet' }]",
			description:
				'Series definitions: { key, label, value?, color?, dashed?, gradient? }. Accepts Wee UI color names or any CSS color.'
		},
		{
			name: 'height',
			type: 'string',
			default: "'260px' ('56px' for sparkline)",
			description: 'Explicit CSS height for the chart container.'
		},
		{
			name: 'showLegend',
			type: 'boolean',
			default: 'true when multiple series (false for sparkline)',
			description: 'Toggles the Wee UI legend pills rendered below the chart.'
		},
		{
			name: 'showTooltip',
			type: 'boolean',
			default: 'true',
			description: 'Enables interactive hover highlights and the floating tooltip card.'
		},
		{
			name: 'showGrid',
			type: 'boolean',
			default: 'true (false for sparkline)',
			description: 'Shows dashed horizontal grid lines.'
		},
		{
			name: 'showAxes',
			type: 'boolean',
			default: 'true (false for sparkline)',
			description: 'Shows X and Y axis labels and baseline rule.'
		},
		{
			name: 'yDomain',
			type: '[number, number]',
			description: 'Explicit [min, max] bounds for the value axis.'
		},
		{
			name: 'yBaseline',
			type: 'number | null',
			default: '0 (null for sparkline)',
			description: 'Baseline value anchored in the Y domain. Pass null to fit the data extent.'
		},
		{
			name: 'yNice',
			type: 'boolean',
			default: 'true (false for sparkline)',
			description: 'Rounds the Y domain endpoints to clean tick intervals.'
		},
		{
			name: 'padding',
			type: '{ top?: number; right?: number; bottom?: number; left?: number }',
			description: 'Overrides inner plot padding around the axes.'
		},
		{
			name: 'formatX',
			type: '(v: unknown) => string',
			description: 'Formatter for X-axis tick labels and the tooltip header.'
		},
		{
			name: 'formatY',
			type: '(v: number | string) => string',
			description: 'Formatter for Y-axis tick labels.'
		},
		{
			name: 'formatValue',
			type: '(v: number) => string',
			description: 'Formatter for numeric series values in the default tooltip.'
		},
		{
			name: 'emptyText',
			type: 'string',
			default: "'No chart data available.'",
			description: 'Fallback message shown when data is empty.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes on the outer container, merged with cn().'
		},
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Additional attributes such as aria-label or id on the outer wrapper.'
		}
	],
	snippets: [
		{
			name: 'tooltip',
			type: 'Snippet<[{ data: T }]>',
			description:
				'Custom body rendered inside the themed Wee UI tooltip card for the hovered datum.'
		}
	],
	a11y: {
		aria: [
			'Pass aria-label on Chart or pair it with a card heading so screen readers can identify the visualization.',
			'Decorative legend dots and dashed swatches set aria-hidden="true" beside their text labels.',
			'Do not rely on color alone when series share a plot: assign clear series labels and use dashed for target baselines.'
		],
		focus:
			'The chart plot is not in the Tab order and tooltips respond to pointer interaction. Pair critical metrics with visible summary text or an adjacent table.'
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
	related: ['table', 'card', 'timeline']
};
