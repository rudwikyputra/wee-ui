<script lang="ts">
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';

	const data = [
		{ label: 'Mon', desktop: 1420, mobile: 980 },
		{ label: 'Tue', desktop: 1680, mobile: 1120 },
		{ label: 'Wed', desktop: 1590, mobile: 1290 },
		{ label: 'Thu', desktop: 1890, mobile: 1410 },
		{ label: 'Fri', desktop: 2140, mobile: 1580 },
		{ label: 'Sat', desktop: 1710, mobile: 1490 },
		{ label: 'Sun', desktop: 1630, mobile: 1380 }
	];

	const series: ChartSeries[] = [
		{ key: 'desktop', label: 'Desktop', color: 'violet' },
		{ key: 'mobile', label: 'Mobile', color: 'mint' }
	];
</script>

<Chart
	type="line"
	{data}
	{series}
	formatY={(v) => `${Number(v) >= 1000 ? `${(Number(v) / 1000).toFixed(1)}k` : v}`}
	aria-label="Daily active sessions by device"
/>
