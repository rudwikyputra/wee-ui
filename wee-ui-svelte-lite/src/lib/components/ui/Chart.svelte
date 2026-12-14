<script lang="ts" module>
	export type ChartType = 'line' | 'bar' | 'area' | 'sparkline';

	export type ChartColor = 'violet' | 'mint' | 'amber' | 'coral' | 'sky';

	export type ChartSeries = {
		key: string;
		label: string;
		value?: string;
		color?: ChartColor | string;
		dashed?: boolean;
		gradient?: boolean;
	};
</script>

<script lang="ts" generics="T extends object = Record<string, unknown>">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import {
		AreaChart,
		LineChart,
		BarChart,
		Area,
		Spline,
		LinearGradient,
		Tooltip,
		type ChartState
	} from 'layerchart';
	import { curveMonotoneX } from 'd3-shape';
	import { cn } from '#lib/utils/cn.ts';

	type ChartPadding = {
		top?: number;
		right?: number;
		bottom?: number;
		left?: number;
	};

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> & {
		type?: ChartType;
		data: readonly T[];
		x?: string;
		series?: ChartSeries[];
		height?: string;
		showLegend?: boolean;
		showTooltip?: boolean;
		showGrid?: boolean;
		showAxes?: boolean;
		yDomain?: [number, number];
		yBaseline?: number | null;
		yNice?: boolean;
		padding?: ChartPadding;
		formatX?: (v: unknown) => string;
		formatY?: (v: number | string) => string;
		formatValue?: (v: number) => string;
		tooltip?: Snippet<[{ data: T }]>;
		emptyText?: string;
		class?: string;
	};

	let {
		type = 'area',
		data,
		x = 'label',
		series,
		height,
		showLegend,
		showTooltip = true,
		showGrid,
		showAxes,
		yDomain,
		yBaseline,
		yNice,
		padding,
		formatX,
		formatY,
		formatValue,
		tooltip: tooltipSnippet,
		emptyText = 'No chart data available.',
		class: className = '',
		...rest
	}: Props = $props();

	const chartColorMap: Record<ChartColor, string> = {
		violet: 'var(--primary)',
		mint: 'var(--color-pop-mint)',
		amber: 'var(--color-pop-amber)',
		coral: 'var(--color-pop-coral)',
		sky: 'var(--color-pop-sky)'
	};

	const defaultPalette: ChartColor[] = ['violet', 'mint', 'sky', 'amber', 'coral'];

	function resolveChartColor(color?: ChartColor | string, index = 0): string {
		if (!color) {
			return chartColorMap[defaultPalette[index % defaultPalette.length]];
		}
		if (color in chartColorMap) {
			return chartColorMap[color as ChartColor];
		}
		return color;
	}

	const fallbackSeries: ChartSeries[] = [
		{ key: 'default', label: 'Value', value: 'value', color: 'violet' }
	];

	const isSparkline = $derived(type === 'sparkline');
	const resolvedHeight = $derived(height ?? (isSparkline ? '56px' : '260px'));
	const resolvedShowGrid = $derived(showGrid ?? !isSparkline);
	const resolvedShowAxes = $derived(showAxes ?? !isSparkline);

	const resolvedSeries = $derived(
		(series && series.length > 0 ? series : fallbackSeries).map((s, index) => ({
			key: s.key,
			label: s.label,
			valueKey: s.value ?? (s.key === 'default' ? 'value' : s.key),
			resolvedColor: resolveChartColor(s.color, index),
			dashed: s.dashed ?? false,
			gradient: s.gradient !== false
		}))
	);

	const layerSeries = $derived(
		resolvedSeries.map((s) => ({
			key: s.key,
			label: s.label,
			value: s.valueKey,
			color: s.resolvedColor
		}))
	);

	const resolvedShowLegend = $derived(showLegend ?? (resolvedSeries.length > 1 && !isSparkline));
	const resolvedYBaseline = $derived(yBaseline !== undefined ? yBaseline : isSparkline ? null : 0);
	const resolvedYNice = $derived(yNice !== undefined ? yNice : !isSparkline);

	const resolvedPadding = $derived({
		...(isSparkline
			? { top: 4, right: 2, bottom: 2, left: 2 }
			: resolvedShowAxes
				? { top: 12, right: 12, bottom: 26, left: 48 }
				: { top: 8, right: 8, bottom: 8, left: 8 }),
		...padding
	});

	const singleSeriesValueKey = $derived(
		resolvedSeries.length === 1 ? resolvedSeries[0].valueKey : undefined
	);

	const isContinuousX = $derived.by(() => {
		if (type === 'bar' || data.length === 0) return false;
		const firstX = getField(data[0], x);
		return firstX instanceof Date || typeof firstX === 'number';
	});

	const tooltipContextConfig = $derived(
		showTooltip ? { mode: (isContinuousX ? 'quadtree-x' : 'band') as 'quadtree-x' | 'band' } : false
	);

	const gridConfig = $derived(
		resolvedShowGrid ? { x: false, y: { stroke: 'var(--border)', dashArray: [3, 3] } } : false
	);

	const ruleConfig = $derived(
		resolvedShowAxes
			? { y: resolvedYBaseline === 0 ? 0 : ('$bottom' as const), x: false, stroke: 'var(--border)' }
			: false
	);

	const axisProps = $derived({
		xAxis: {
			tickMarks: false,
			rule: false,
			tickSpacing: 64,
			tickOcclusion: { priority: 'start-end' as const, padding: 8 },
			...(formatX ? { format: formatX } : {}),
			tickLabelProps: {
				fill: 'var(--muted-foreground)',
				stroke: 'none',
				fontSize: 11,
				class: 'font-mono tabular-nums'
			}
		},
		yAxis: {
			tickMarks: false,
			rule: false,
			ticks: 5,
			...(formatY ? { format: formatY } : {}),
			tickLabelProps: {
				fill: 'var(--muted-foreground)',
				stroke: 'none',
				fontSize: 11,
				class: 'font-mono tabular-nums'
			}
		}
	});

	const lineAreaHighlight = $derived(
		showTooltip
			? isSparkline
				? {
						lines: false,
						points:
							resolvedSeries.length === 1
								? {
										r: 3.5,
										fill: resolvedSeries[0].resolvedColor,
										stroke: 'var(--surface)',
										strokeWidth: 2
									}
								: { r: 3.5, stroke: 'var(--surface)', strokeWidth: 2 }
					}
				: {
						lines: { stroke: 'var(--border)', strokeWidth: 1.5 },
						points:
							resolvedSeries.length === 1
								? {
										r: 4,
										fill: resolvedSeries[0].resolvedColor,
										stroke: 'var(--surface)',
										strokeWidth: 2
									}
								: { r: 4, stroke: 'var(--surface)', strokeWidth: 2 }
					}
			: false
	);

	function getField(point: unknown, key: string): unknown {
		if (point && typeof point === 'object') {
			return (point as Record<string, unknown>)[key];
		}
		return undefined;
	}

	function formatTooltipX(point: unknown): string {
		const raw = getField(point, x);
		if (formatX) return formatX(raw);
		if (raw instanceof Date) return raw.toLocaleDateString();
		return raw == null ? '' : String(raw);
	}

	function formatTooltipValue(point: unknown, valueKey: string): string {
		const raw = getField(point, valueKey);
		if (typeof raw === 'number') {
			return formatValue ? formatValue(raw) : raw.toLocaleString();
		}
		return raw == null ? '—' : String(raw);
	}
</script>

{#snippet chartTooltip({ context }: { context: ChartState })}
	<Tooltip.Root
		{context}
		variant="none"
		classes={{
			container: isSparkline
				? 'rounded-lg border border-border bg-surface px-2.5 py-1.5 text-foreground shadow-lg'
				: 'min-w-[180px] rounded-xl border border-border bg-surface p-3 text-foreground shadow-lg'
		}}
	>
		{#snippet children({ data: rawPoint })}
			{#if tooltipSnippet}
				{@render tooltipSnippet({ data: rawPoint as T })}
			{:else if isSparkline && resolvedSeries.length === 1}
				{@const s = resolvedSeries[0]}
				<div class="flex items-center gap-2 text-xs">
					<span
						class="h-1.5 w-1.5 shrink-0 rounded-full"
						style:background-color={s.resolvedColor}
						aria-hidden="true"
					></span>
					<span class="text-muted-foreground">{formatTooltipX(rawPoint)}</span>
					<span class="font-mono font-semibold text-foreground tabular-nums">
						{formatTooltipValue(rawPoint, s.valueKey)}
					</span>
				</div>
			{:else}
				<div class="space-y-2 text-xs">
					<div class="border-b border-border pb-1.5 font-semibold text-foreground">
						{formatTooltipX(rawPoint)}
					</div>
					<div class="space-y-1">
						{#each resolvedSeries as s (s.key)}
							<div class="flex items-center justify-between gap-4">
								<span class="inline-flex items-center gap-1.5 text-muted-foreground">
									{#if s.dashed}
										<span
											class="h-0 w-3 border-t-2 border-dashed"
											style:border-color={s.resolvedColor}
											aria-hidden="true"
										></span>
									{:else}
										<span
											class="h-2 w-2 shrink-0 rounded-full"
											style:background-color={s.resolvedColor}
											aria-hidden="true"
										></span>
									{/if}
									<span>{s.label}</span>
								</span>
								<span class="font-mono font-semibold text-foreground tabular-nums">
									{formatTooltipValue(rawPoint, s.valueKey)}
								</span>
							</div>
						{/each}
					</div>
				</div>
			{/if}
		{/snippet}
	</Tooltip.Root>
{/snippet}

<div class={cn('w-full', className)} {...rest}>
	<div class="w-full" style:height={resolvedHeight}>
		{#if data.length === 0}
			<div
				class={cn(
					'flex h-full w-full items-center justify-center text-xs text-muted-foreground',
					!isSparkline && 'rounded-xl border border-dashed border-border bg-surface-subtle/40'
				)}
			>
				{emptyText}
			</div>
		{:else if type === 'line'}
			<LineChart
				{data}
				{x}
				y={singleSeriesValueKey}
				series={layerSeries}
				seriesLayout="overlap"
				{yDomain}
				yBaseline={resolvedYBaseline}
				yNice={resolvedYNice}
				padding={resolvedPadding}
				axis={resolvedShowAxes}
				grid={gridConfig}
				rule={ruleConfig}
				tooltipContext={tooltipContextConfig}
				highlight={lineAreaHighlight}
				props={axisProps}
				tooltip={showTooltip ? chartTooltip : undefined}
			>
				{#snippet marks()}
					{#each resolvedSeries as s (s.key)}
						<Spline
							seriesKey={s.key}
							y={s.valueKey}
							curve={curveMonotoneX}
							stroke={s.resolvedColor}
							strokeWidth={s.dashed ? 2 : 2.25}
							stroke-dasharray={s.dashed ? '5 4' : undefined}
						/>
					{/each}
				{/snippet}
			</LineChart>
		{:else if type === 'bar'}
			<BarChart
				{data}
				{x}
				y={singleSeriesValueKey}
				series={layerSeries}
				seriesLayout={resolvedSeries.length > 1 ? 'group' : 'overlap'}
				groupPadding={resolvedSeries.length > 1 ? 0.16 : 0}
				bandPadding={0.36}
				{yDomain}
				yBaseline={resolvedYBaseline}
				yNice={resolvedYNice}
				padding={resolvedPadding}
				axis={resolvedShowAxes}
				grid={gridConfig}
				rule={ruleConfig}
				tooltipContext={tooltipContextConfig}
				highlight={showTooltip ? { area: true } : false}
				props={{
					...axisProps,
					bars: {
						radius: 6,
						strokeWidth: 0,
						stroke: 'none'
					}
				}}
				tooltip={showTooltip ? chartTooltip : undefined}
			/>
		{:else}
			<AreaChart
				{data}
				{x}
				y={singleSeriesValueKey}
				series={layerSeries}
				seriesLayout="overlap"
				{yDomain}
				yBaseline={resolvedYBaseline}
				yNice={resolvedYNice}
				padding={resolvedPadding}
				axis={resolvedShowAxes}
				grid={gridConfig}
				rule={ruleConfig}
				tooltipContext={tooltipContextConfig}
				highlight={lineAreaHighlight}
				props={axisProps}
				tooltip={showTooltip ? chartTooltip : undefined}
			>
				{#snippet marks()}
					{#each resolvedSeries as s (s.key)}
						{#if s.dashed}
							<Spline
								seriesKey={s.key}
								y={s.valueKey}
								curve={curveMonotoneX}
								stroke={s.resolvedColor}
								strokeWidth={2}
								stroke-dasharray="5 4"
							/>
						{:else if s.gradient}
							<LinearGradient
								vertical
								stops={[
									[
										0,
										`color-mix(in srgb, ${s.resolvedColor} ${isSparkline ? 28 : 26}%, transparent)`
									],
									[1, `color-mix(in srgb, ${s.resolvedColor} 0%, transparent)`]
								]}
							>
								{#snippet children({ gradient })}
									<Area
										seriesKey={s.key}
										curve={curveMonotoneX}
										fill={gradient}
										line={{
											stroke: s.resolvedColor,
											strokeWidth: isSparkline ? 2 : 2.25
										}}
									/>
								{/snippet}
							</LinearGradient>
						{:else}
							<Area
								seriesKey={s.key}
								curve={curveMonotoneX}
								fill={`color-mix(in srgb, ${s.resolvedColor} 16%, transparent)`}
								line={{
									stroke: s.resolvedColor,
									strokeWidth: isSparkline ? 2 : 2.25
								}}
							/>
						{/if}
					{/each}
				{/snippet}
			</AreaChart>
		{/if}
	</div>

	{#if resolvedShowLegend}
		<div class="mt-3 flex flex-wrap items-center gap-2" aria-label="Chart legend">
			{#each resolvedSeries as s (s.key)}
				<span
					class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground"
				>
					{#if s.dashed}
						<span
							class="h-0 w-3.5 border-t-2 border-dashed"
							style:border-color={s.resolvedColor}
							aria-hidden="true"
						></span>
					{:else}
						<span
							class="h-2 w-2 shrink-0 rounded-full"
							style:background-color={s.resolvedColor}
							aria-hidden="true"
						></span>
					{/if}
					<span>{s.label}</span>
				</span>
			{/each}
		</div>
	{/if}
</div>
