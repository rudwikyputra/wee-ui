<script lang="ts">
	import Chart, { type ChartSeries } from '#lib/components/ui/Chart.svelte';

	const data = [
		{ label: 'Jul', revenue: 38200, target: 36500 },
		{ label: 'Aug', revenue: 40400, target: 38000 },
		{ label: 'Sep', revenue: 41900, target: 40000 },
		{ label: 'Oct', revenue: 43800, target: 41800 },
		{ label: 'Nov', revenue: 42100, target: 43000 },
		{ label: 'Dec', revenue: 48920, target: 45000 }
	];

	const series: ChartSeries[] = [
		{ key: 'revenue', label: 'Revenue', color: 'violet' },
		{ key: 'target', label: 'Target', color: 'sky', dashed: true }
	];

	const currency = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		maximumFractionDigits: 0
	});

	function formatY(value: number | string): string {
		const n = typeof value === 'number' ? value : Number(value);
		return Number.isFinite(n) ? `$${Math.round(n / 1000)}k` : String(value);
	}
</script>

<Chart
	type="area"
	{data}
	{series}
	{formatY}
	formatValue={(v) => currency.format(v)}
	aria-label="Monthly revenue against target"
/>
