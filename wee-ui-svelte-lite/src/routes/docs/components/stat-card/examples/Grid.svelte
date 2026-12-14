<script lang="ts">
	import StatCard from '#lib/components/ui/StatCard.svelte';
	import { Activity, CreditCard, Users, Zap } from 'lucide-svelte';
</script>

<div class="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
	<StatCard
		title="Total Revenue"
		value="$128,430"
		delta="+14.2%"
		trend="up"
		description="From 1,240 invoices"
		hoverable
	>
		{#snippet icon()}
			<CreditCard class="h-4 w-4" />
		{/snippet}
	</StatCard>

	<StatCard
		title="New Signups"
		value="2,340"
		delta="+5.8%"
		trend="up"
		description="218 in the last 24h"
		hoverable
	>
		{#snippet icon()}
			<Users class="h-4 w-4" />
		{/snippet}
	</StatCard>

	<StatCard
		title="Error Rate"
		value="0.12%"
		delta="+0.04%"
		trend="down"
		description="Above 0.08% target"
		hoverable
	>
		{#snippet icon()}
			<Activity class="h-4 w-4" />
		{/snippet}
	</StatCard>

	<StatCard
		title="API Requests"
		value="1.42M"
		delta="0.0%"
		trend="neutral"
		description="Steady across 4 regions"
		hoverable
	>
		{#snippet icon()}
			<Zap class="h-4 w-4" />
		{/snippet}
	</StatCard>
</div>
