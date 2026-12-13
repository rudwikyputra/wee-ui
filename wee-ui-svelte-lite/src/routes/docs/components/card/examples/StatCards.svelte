<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import type { BadgeVariant } from '#lib/components/ui/Badge.svelte';

	const stats: { label: string; value: string; change: string; variant: BadgeVariant }[] = [
		{ label: 'Revenue', value: '$48,210', change: '+12%', variant: 'mint' },
		{ label: 'New users', value: '1,284', change: '+4%', variant: 'sky' },
		{ label: 'Churn', value: '2.1%', change: '-0.3%', variant: 'coral' }
	];
</script>

<div class="grid w-full gap-3 sm:grid-cols-3">
	{#each stats as stat (stat.label)}
		<Card padding="sm">
			<p class="text-xs text-muted-foreground">{stat.label}</p>
			<div class="mt-2 flex items-end justify-between gap-2">
				<p class="text-xl font-semibold tracking-tight">{stat.value}</p>
				<Badge variant={stat.variant}>{stat.change}</Badge>
			</div>
		</Card>
	{/each}
</div>
