<script lang="ts">
	import Collapsible from '#lib/components/ui/Collapsible.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';

	const pinned = { name: 'wee-ui', stars: 128 };
	const more = [
		{ name: 'wee-ui-pro', stars: 42 },
		{ name: 'wee-dashboard', stars: 17 },
		{ name: 'wee-icons', stars: 9 }
	];
</script>

<Card class="w-full max-w-sm" padding="sm">
	<div class="mb-2 flex items-center justify-between">
		<p class="text-sm font-semibold text-foreground">Repositories</p>
		<Badge class="font-mono tabular-nums">{more.length + 1}</Badge>
	</div>
	<div class="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
		<span class="font-mono text-foreground">{pinned.name}</span>
		<span class="font-mono text-xs text-muted-foreground tabular-nums">★ {pinned.stars}</span>
	</div>
	<Collapsible icon triggerClass="mt-1 px-2 text-xs text-muted-foreground">
		{#snippet trigger({ open })}
			<span>{open ? 'Show less' : `Show ${more.length} more`}</span>
		{/snippet}
		<ul class="space-y-2">
			{#each more as repo (repo.name)}
				<li
					class="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
				>
					<span class="font-mono text-foreground">{repo.name}</span>
					<span class="font-mono text-xs text-muted-foreground tabular-nums">★ {repo.stars}</span>
				</li>
			{/each}
		</ul>
	</Collapsible>
</Card>
