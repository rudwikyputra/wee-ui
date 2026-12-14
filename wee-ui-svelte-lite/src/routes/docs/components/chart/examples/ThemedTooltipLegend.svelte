<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';

	type FunnelPoint = {
		label: string;
		signups: number;
		goal: number;
		conversionPct: number;
	};

	const data: FunnelPoint[] = [
		{ label: 'Jul', signups: 840, goal: 800, conversionPct: 4.1 },
		{ label: 'Aug', signups: 920, goal: 850, conversionPct: 4.4 },
		{ label: 'Sep', signups: 1080, goal: 950, conversionPct: 4.8 },
		{ label: 'Oct', signups: 1010, goal: 1050, conversionPct: 4.6 },
		{ label: 'Nov', signups: 1240, goal: 1120, conversionPct: 5.1 },
		{ label: 'Dec', signups: 1390, goal: 1200, conversionPct: 5.4 }
	];

	const series: ChartSeries[] = [
		{ key: 'signups', label: 'Paid Signups', color: 'mint' },
		{ key: 'goal', label: 'Monthly Goal', color: 'amber', dashed: true }
	];
</script>

<Chart type="area" {data} {series} showLegend aria-label="Paid signups versus monthly goal">
	{#snippet tooltip({ data: point })}
		{@const delta = point.signups - point.goal}
		<div class="space-y-2 text-xs">
			<div class="flex items-center justify-between gap-3 border-b border-border pb-1.5">
				<span class="font-semibold text-foreground">{point.label}</span>
				<Badge
					variant={delta >= 0 ? 'mint' : 'coral'}
					class="px-1.5 py-0 font-mono text-[10px] tabular-nums"
				>
					{delta >= 0 ? '+' : ''}{delta}
				</Badge>
			</div>
			<div class="space-y-1">
				<div class="flex items-center justify-between gap-4">
					<span class="inline-flex items-center gap-1.5 text-muted-foreground">
						<span class="h-2 w-2 rounded-full bg-pop-mint" aria-hidden="true"></span>
						Signups
					</span>
					<span class="font-mono font-semibold text-foreground tabular-nums">
						{point.signups.toLocaleString()}
					</span>
				</div>
				<div class="flex items-center justify-between gap-4">
					<span class="inline-flex items-center gap-1.5 text-muted-foreground">
						<span class="h-0 w-3 border-t-2 border-dashed border-pop-amber" aria-hidden="true"
						></span>
						Goal
					</span>
					<span class="font-mono font-semibold text-foreground tabular-nums">
						{point.goal.toLocaleString()}
					</span>
				</div>
				<div class="flex items-center justify-between gap-4 pt-0.5">
					<span class="text-muted-foreground">Conversion</span>
					<span class="font-mono font-medium text-muted-foreground tabular-nums">
						{point.conversionPct.toFixed(1)}%
					</span>
				</div>
			</div>
		</div>
	{/snippet}
</Chart>
