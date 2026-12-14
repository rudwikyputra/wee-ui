<script lang="ts">
	import { Search, SearchX } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	type Endpoint = {
		id: string;
		name: string;
		url: string;
	};

	const endpoints: Endpoint[] = [
		{ id: 'wh_01', name: 'Deployment events', url: 'https://api.acme.dev/hooks/deploy' },
		{ id: 'wh_02', name: 'Invoice paid', url: 'https://api.acme.dev/hooks/billing' },
		{ id: 'wh_03', name: 'Member invited', url: 'https://api.acme.dev/hooks/team' }
	];

	let query = $state('staging-eu');

	const filtered = $derived.by(() => {
		const term = query.trim().toLowerCase();
		if (!term) return endpoints;
		return endpoints.filter(
			(item) =>
				item.name.toLowerCase().includes(term) ||
				item.url.toLowerCase().includes(term) ||
				item.id.toLowerCase().includes(term)
		);
	});
</script>

<div class="w-full max-w-md space-y-3">
	<Input aria-label="Filter webhook endpoints" placeholder="Filter endpoints..." bind:value={query}>
		{#snippet leading()}
			<Search class="h-4 w-4" />
		{/snippet}
	</Input>

	{#if filtered.length > 0}
		<div class="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
			{#each filtered as endpoint (endpoint.id)}
				<div class="flex items-center justify-between gap-3 px-4 py-3">
					<div class="min-w-0">
						<p class="truncate text-sm font-medium text-foreground">{endpoint.name}</p>
						<p class="truncate font-mono text-xs text-muted-foreground">{endpoint.url}</p>
					</div>
					<span class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
						{endpoint.id}
					</span>
				</div>
			{/each}
		</div>
	{:else}
		<EmptyState role="status" title="No matching endpoints">
			{#snippet icon()}
				<SearchX class="h-5 w-5" />
			{/snippet}
			<p>
				No endpoints matched <span class="font-mono text-foreground">"{query.trim()}"</span>. Try a
				different keyword or clear the filter.
			</p>
			{#snippet action()}
				<Button variant="outline" size="sm" onclick={() => (query = '')}>Clear filter</Button>
			{/snippet}
		</EmptyState>
	{/if}
</div>
