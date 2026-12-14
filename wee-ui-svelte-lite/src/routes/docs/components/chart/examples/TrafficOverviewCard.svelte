<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';

	type RangeKey = '7d' | '30d';

	type TrafficPoint = {
		label: string;
		visitors: number;
		target: number;
		signups: number;
	};

	const seriesByRange: Record<RangeKey, TrafficPoint[]> = {
		'7d': [
			{ label: 'Mon', visitors: 3200, target: 3000, signups: 148 },
			{ label: 'Tue', visitors: 3840, target: 3350, signups: 186 },
			{ label: 'Wed', visitors: 3620, target: 3500, signups: 174 },
			{ label: 'Thu', visitors: 4290, target: 3800, signups: 215 },
			{ label: 'Fri', visitors: 4610, target: 4100, signups: 238 },
			{ label: 'Sat', visitors: 3410, target: 3250, signups: 162 },
			{ label: 'Sun', visitors: 3180, target: 3100, signups: 151 }
		],
		'30d': [
			{ label: 'W1', visitors: 19400, target: 18500, signups: 920 },
			{ label: 'W2', visitors: 22100, target: 20500, signups: 1085 },
			{ label: 'W3', visitors: 24800, target: 23000, signups: 1210 },
			{ label: 'W4', visitors: 27900, target: 25500, signups: 1410 }
		]
	};

	const rangeTabs: TabItem[] = [
		{ value: '7d', label: '7D' },
		{ value: '30d', label: '30D' }
	];

	const chartSeries: ChartSeries[] = [
		{ key: 'visitors', label: 'Unique Visitors', color: 'violet' },
		{ key: 'target', label: 'Target Pace', color: 'mint', dashed: true }
	];

	let activeRange = $state('7d');
	const currentRange = $derived<RangeKey>(activeRange === '30d' ? '30d' : '7d');
	const activeData = $derived(seriesByRange[currentRange]);
	const totalVisitors = $derived(activeData.reduce((sum, point) => sum + point.visitors, 0));
	const totalTarget = $derived(activeData.reduce((sum, point) => sum + point.target, 0));
	const totalSignups = $derived(activeData.reduce((sum, point) => sum + point.signups, 0));
	const pacePct = $derived(
		totalTarget > 0 ? ((totalVisitors - totalTarget) / totalTarget) * 100 : 0
	);
</script>

<Card padding="lg" class="w-full space-y-5">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
		<div>
			<h4 class="text-sm font-semibold text-foreground">Traffic Overview</h4>
			<div class="mt-1.5 flex flex-wrap items-center gap-2.5">
				<span class="font-mono text-2xl font-bold tracking-tight text-foreground tabular-nums">
					{totalVisitors.toLocaleString()}
				</span>
				<Badge variant={pacePct >= 0 ? 'mint' : 'amber'} dot class="font-mono tabular-nums">
					{pacePct >= 0 ? '+' : ''}{pacePct.toFixed(1)}% vs target
				</Badge>
				<span class="font-mono text-xs text-muted-foreground tabular-nums">
					{totalSignups.toLocaleString()} signups
				</span>
			</div>
		</div>

		<Tabs items={rangeTabs} bind:value={activeRange} size="sm" class="w-auto" />
	</div>

	<Chart
		type="area"
		data={activeData}
		series={chartSeries}
		height="240px"
		formatY={(v) => (Number(v) >= 1000 ? `${(Number(v) / 1000).toFixed(0)}k` : String(v))}
		aria-label="Traffic and target pace overview"
	/>
</Card>
