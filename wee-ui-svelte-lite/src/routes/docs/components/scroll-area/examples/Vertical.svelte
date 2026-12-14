<script lang="ts">
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';

	const endpoints = [
		{ id: 'ep-1', method: 'GET', path: '/v1/projects' },
		{ id: 'ep-2', method: 'POST', path: '/v1/projects' },
		{ id: 'ep-3', method: 'GET', path: '/v1/projects/:id' },
		{ id: 'ep-4', method: 'PATCH', path: '/v1/projects/:id' },
		{ id: 'ep-5', method: 'DELETE', path: '/v1/projects/:id' },
		{ id: 'ep-6', method: 'GET', path: '/v1/deployments' },
		{ id: 'ep-7', method: 'POST', path: '/v1/deployments' },
		{ id: 'ep-8', method: 'GET', path: '/v1/deployments/:id/logs' },
		{ id: 'ep-9', method: 'POST', path: '/v1/webhooks' },
		{ id: 'ep-10', method: 'GET', path: '/v1/audit-events' }
	];
</script>

<ScrollArea class="h-56 w-full max-w-sm rounded-xl border border-border bg-surface">
	<div class="divide-y divide-border">
		{#each endpoints as endpoint (endpoint.id)}
			<div class="flex items-center gap-3 px-4 py-2.5 text-xs">
				<span class="w-14 shrink-0 font-mono font-semibold text-primary">
					{endpoint.method}
				</span>
				<span class="truncate font-mono text-muted-foreground">{endpoint.path}</span>
			</div>
		{/each}
	</div>
</ScrollArea>
