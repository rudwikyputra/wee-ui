<script lang="ts">
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';

	const data = [
		{ label: '00:00', value: 18400 },
		{ label: '04:00', value: 14200 },
		{ label: '08:00', value: 26800 },
		{ label: '12:00', value: 39500 },
		{ label: '16:00', value: 44200 },
		{ label: '20:00', value: 33100 }
	];

	const series: ChartSeries[] = [
		{ key: 'requests', label: 'API Requests', value: 'value', color: 'mint' }
	];
</script>

<Chart
	type="area"
	{data}
	{series}
	formatY={(v) => `${Math.round(Number(v) / 1000)}k`}
	formatValue={(v) => `${v.toLocaleString()} req/hr`}
	aria-label="Hourly API throughput"
/>
