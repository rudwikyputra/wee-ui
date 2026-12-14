<script lang="ts">
	import StatCard from '#lib/components/ui/StatCard.svelte';
</script>

<div class="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
	<StatCard
		title="Active Users"
		value="14,820"
		delta="+8.2%"
		trend="up"
		description="Last 30 days"
	/>
	<StatCard
		title="Churn Rate"
		value="1.84%"
		delta="-0.4%"
		trend="down"
		description="Last 30 days"
	/>
	<StatCard
		title="Avg. Latency"
		value="42ms"
		delta="0.0%"
		trend="neutral"
		description="No change"
	/>
</div>
