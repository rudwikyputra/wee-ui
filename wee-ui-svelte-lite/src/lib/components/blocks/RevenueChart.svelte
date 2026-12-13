<script lang="ts" module>
	export type RevenueRangeKey = '7d' | '30d' | '12m';

	export type RevenueDataPoint = {
		label: string;
		revenue: number;
		target: number;
		orders: number;
	};
</script>

<script lang="ts">
	import { AreaChart, Area, Spline, LinearGradient, Tooltip } from 'layerchart';
	import { curveMonotoneX } from 'd3-shape';
	import { Tabs } from 'bits-ui';
	import Card from '#lib/components/ui/Card.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		seriesByRange: Record<RevenueRangeKey, RevenueDataPoint[]>;
		defaultRange?: RevenueRangeKey;
		title?: string;
		class?: string;
	};

	let {
		seriesByRange,
		defaultRange = '12m',
		title = 'Revenue & Target',
		class: className = ''
	}: Props = $props();

	let selectedRange = $state<RevenueRangeKey | undefined>(undefined);
	const activeRange = $derived<RevenueRangeKey>(selectedRange ?? defaultRange);

	const rangeOptions: Array<{ key: RevenueRangeKey; label: string }> = [
		{ key: '7d', label: '7D' },
		{ key: '30d', label: '30D' },
		{ key: '12m', label: '12M' }
	];

	const chartData = $derived(seriesByRange[activeRange] ?? []);
	const totalRevenue = $derived(chartData.reduce((sum, d) => sum + d.revenue, 0));
	const totalTarget = $derived(chartData.reduce((sum, d) => sum + d.target, 0));
	const totalOrders = $derived(chartData.reduce((sum, d) => sum + d.orders, 0));
	const vsTargetPct = $derived(
		totalTarget > 0 ? ((totalRevenue - totalTarget) / totalTarget) * 100 : 0
	);

	const currencyFormatter = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		maximumFractionDigits: 0
	});

	function formatCurrency(amount: number): string {
		return currencyFormatter.format(amount);
	}

	function formatYAxis(value: number | string): string {
		const numeric = typeof value === 'number' ? value : Number(value);
		if (!Number.isFinite(numeric)) return String(value);
		if (Math.abs(numeric) >= 1000) {
			const k = numeric / 1000;
			return `$${Number.isInteger(k) ? k : k.toFixed(1)}k`;
		}
		return `$${numeric}`;
	}

	function handleRangeChange(next: string) {
		if (next === '7d' || next === '30d' || next === '12m') {
			selectedRange = next;
		}
	}
</script>

<Card padding="lg" class={cn('flex flex-col', className)}>
	<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
		<div>
			<h3 class="text-sm font-semibold text-foreground">{title}</h3>
			<div class="mt-1.5 flex flex-wrap items-center gap-2.5">
				<span class="font-mono text-2xl font-bold tracking-tight text-foreground tabular-nums">
					{formatCurrency(totalRevenue)}
				</span>
				<Badge variant={vsTargetPct >= 0 ? 'mint' : 'amber'} class="font-mono tabular-nums">
					{vsTargetPct >= 0 ? '+' : ''}{vsTargetPct.toFixed(1)}% vs target
				</Badge>
				<span class="font-mono text-xs text-muted-foreground tabular-nums">
					{totalOrders.toLocaleString()} orders
				</span>
			</div>
		</div>

		<div class="flex flex-col items-start gap-2.5 sm:items-end">
			<Tabs.Root value={activeRange} onValueChange={handleRangeChange}>
				<Tabs.List
					class="inline-flex items-center rounded-lg border border-border bg-surface-subtle p-0.5"
					aria-label="Select revenue timeframe"
				>
					{#each rangeOptions as option (option.key)}
						<Tabs.Trigger
							value={option.key}
							class={cn(
								'cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground transition-all duration-150 active:scale-[0.98]',
								'hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
								'data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-xs'
							)}
						>
							{option.label}
						</Tabs.Trigger>
					{/each}
				</Tabs.List>
			</Tabs.Root>

			<div class="flex items-center gap-4 text-xs text-muted-foreground">
				<span class="inline-flex items-center gap-1.5">
					<span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
					<span>Revenue</span>
				</span>
				<span class="inline-flex items-center gap-1.5">
					<span class="h-0.5 w-3.5 border-t-2 border-dashed border-pop-sky" aria-hidden="true"
					></span>
					<span>Target</span>
				</span>
			</div>
		</div>
	</div>

	<div class="mt-5 h-[280px] w-full">
		{#if chartData.length > 0}
			<AreaChart
				data={chartData}
				x="label"
				series={[
					{ key: 'revenue', label: 'Revenue', value: 'revenue', color: 'var(--primary)' },
					{ key: 'target', label: 'Target', value: 'target', color: 'var(--color-pop-sky)' }
				]}
				seriesLayout="overlap"
				tooltipContext={{ mode: 'band' }}
				padding={{ top: 12, right: 12, bottom: 26, left: 48 }}
				grid={{
					x: false,
					y: { stroke: 'var(--border)', dashArray: [3, 3] }
				}}
				rule={{ y: 0, x: false, stroke: 'var(--border)' }}
				props={{
					xAxis: {
						tickMarks: false,
						rule: false,
						tickSpacing: 64,
						tickOcclusion: { priority: 'start-end', padding: 8 },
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
						format: formatYAxis,
						tickLabelProps: {
							fill: 'var(--muted-foreground)',
							stroke: 'none',
							fontSize: 11,
							class: 'font-mono tabular-nums'
						}
					}
				}}
				highlight={{
					lines: { stroke: 'var(--border)', strokeWidth: 1.5 },
					points: { stroke: 'var(--surface)', strokeWidth: 2, r: 4 }
				}}
			>
				{#snippet marks()}
					<LinearGradient
						vertical
						stops={[
							[0, 'color-mix(in srgb, var(--primary) 26%, transparent)'],
							[1, 'color-mix(in srgb, var(--primary) 0%, transparent)']
						]}
					>
						{#snippet children({ gradient })}
							<Area
								seriesKey="revenue"
								curve={curveMonotoneX}
								fill={gradient}
								line={{ stroke: 'var(--primary)', strokeWidth: 2.5 }}
							/>
						{/snippet}
					</LinearGradient>
					<Spline
						seriesKey="target"
						y="target"
						curve={curveMonotoneX}
						stroke="var(--color-pop-sky)"
						strokeWidth={2}
						stroke-dasharray="5 4"
					/>
				{/snippet}
				{#snippet tooltip({ context })}
					<Tooltip.Root
						{context}
						variant="none"
						classes={{
							container:
								'min-w-[190px] rounded-xl border border-border bg-surface p-3 text-foreground shadow-xl'
						}}
					>
						{#snippet children({ data: rawPoint })}
							{@const point = rawPoint as RevenueDataPoint}
							<div class="space-y-2 text-xs">
								<div class="border-b border-border pb-1.5 font-semibold text-foreground">
									{point.label}
								</div>
								<div class="space-y-1">
									<div class="flex items-center justify-between gap-4">
										<span class="inline-flex items-center gap-1.5 text-muted-foreground">
											<span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
											Revenue
										</span>
										<span class="font-mono font-semibold text-foreground tabular-nums">
											{formatCurrency(point.revenue)}
										</span>
									</div>
									<div class="flex items-center justify-between gap-4">
										<span class="inline-flex items-center gap-1.5 text-muted-foreground">
											<span class="h-2 w-2 rounded-full bg-pop-sky" aria-hidden="true"></span>
											Target
										</span>
										<span class="font-mono font-semibold text-foreground tabular-nums">
											{formatCurrency(point.target)}
										</span>
									</div>
									<div class="flex items-center justify-between gap-4 pt-0.5">
										<span class="text-muted-foreground">Orders</span>
										<span class="font-mono font-medium text-muted-foreground tabular-nums">
											{point.orders.toLocaleString()}
										</span>
									</div>
								</div>
							</div>
						{/snippet}
					</Tooltip.Root>
				{/snippet}
			</AreaChart>
		{/if}
	</div>
</Card>
