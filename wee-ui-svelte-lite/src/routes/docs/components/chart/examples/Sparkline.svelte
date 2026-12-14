<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Chart, { type ChartColor } from '#lib/components/ui/Chart.svelte';

	const metrics: Array<{
		label: string;
		value: string;
		color: ChartColor;
		data: Array<{ label: string; value: number }>;
	}> = [
		{
			label: 'Monthly Revenue',
			value: '$48,920',
			color: 'violet',
			data: [
				{ label: 'W1', value: 39400 },
				{ label: 'W2', value: 41200 },
				{ label: 'W3', value: 43800 },
				{ label: 'W4', value: 42900 },
				{ label: 'W5', value: 46100 },
				{ label: 'W6', value: 48920 }
			]
		},
		{
			label: 'API Success',
			value: '99.94%',
			color: 'mint',
			data: [
				{ label: 'W1', value: 99.82 },
				{ label: 'W2', value: 99.89 },
				{ label: 'W3', value: 99.86 },
				{ label: 'W4', value: 99.91 },
				{ label: 'W5', value: 99.93 },
				{ label: 'W6', value: 99.94 }
			]
		},
		{
			label: 'Median Latency',
			value: '34 ms',
			color: 'amber',
			data: [
				{ label: 'W1', value: 46 },
				{ label: 'W2', value: 44 },
				{ label: 'W3', value: 41 },
				{ label: 'W4', value: 39 },
				{ label: 'W5', value: 36 },
				{ label: 'W6', value: 34 }
			]
		}
	];
</script>

<div class="grid w-full gap-3 sm:grid-cols-3">
	{#each metrics as metric (metric.label)}
		<Card padding="sm" class="space-y-2.5">
			<div class="flex items-baseline justify-between gap-2">
				<span class="text-xs font-medium text-muted-foreground">{metric.label}</span>
				<span class="font-mono text-sm font-semibold text-foreground tabular-nums">
					{metric.value}
				</span>
			</div>
			<Chart
				type="sparkline"
				data={metric.data}
				series={[{ key: 'default', label: metric.label, value: 'value', color: metric.color }]}
				aria-label="{metric.label} trend"
			/>
		</Card>
	{/each}
</div>
