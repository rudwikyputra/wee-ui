<script lang="ts">
	import StatCard from '#lib/components/ui/StatCard.svelte';
	import { DollarSign } from 'lucide-svelte';
</script>

<StatCard
	class="w-full max-w-xs"
	title="Monthly Recurring Revenue"
	value="$48,290"
	delta="+12.5%"
	trend="up"
	description="Compared to $42,920 last month"
>
	{#snippet icon()}
		<DollarSign class="h-4 w-4" />
	{/snippet}
</StatCard>
