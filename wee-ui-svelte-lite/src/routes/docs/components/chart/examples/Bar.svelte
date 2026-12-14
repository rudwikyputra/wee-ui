<script lang="ts">
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';

	const data = [
		{ label: 'Jan', pro: 420, starter: 290 },
		{ label: 'Feb', pro: 485, starter: 310 },
		{ label: 'Mar', pro: 540, starter: 345 },
		{ label: 'Apr', pro: 510, starter: 360 },
		{ label: 'May', pro: 615, starter: 390 },
		{ label: 'Jun', pro: 690, starter: 430 }
	];

	const series: ChartSeries[] = [
		{ key: 'pro', label: 'Pro Plan', color: 'violet' },
		{ key: 'starter', label: 'Starter Plan', color: 'sky' }
	];
</script>

<Chart
	type="bar"
	{data}
	{series}
	formatValue={(v) => `${v.toLocaleString()} seats`}
	aria-label="Monthly seat upgrades by plan"
/>
