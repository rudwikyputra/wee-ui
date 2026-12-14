<script lang="ts">
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';

	const columns = ['Region', 'Status', 'P50', 'P95', 'P99', 'Requests/s', 'Error Rate', 'Version'];
	const rows = Array.from({ length: 12 }, (_, i) => ({
		id: `node-${i + 1}`,
		region: ['iad-1', 'sin-2', 'fra-1', 'nrt-1', 'syd-1', 'lhr-2'][i % 6],
		status: i % 5 === 0 ? 'Degraded' : 'Healthy',
		p50: `${11 + (i % 7)}ms`,
		p95: `${34 + i * 2}ms`,
		p99: `${68 + i * 3}ms`,
		rps: `${(1420 + i * 135).toLocaleString('en-US')}`,
		errors: `0.0${(i % 4) + 1}%`,
		version: `v2.4.${i % 3}`
	}));
</script>

<ScrollArea
	orientation="both"
	type="always"
	class="h-64 w-full max-w-md rounded-xl border border-border bg-surface"
>
	<div class="w-[680px] p-4">
		<div
			class="grid grid-cols-8 gap-3 border-b border-border pb-2 text-xs font-medium text-muted-foreground"
		>
			{#each columns as column (column)}
				<span>{column}</span>
			{/each}
		</div>
		<div class="divide-y divide-border">
			{#each rows as row (row.id)}
				<div class="grid grid-cols-8 items-center gap-3 py-2.5 text-xs">
					<span class="font-mono font-medium text-foreground">{row.region}</span>
					<span class={row.status === 'Healthy' ? 'text-pop-mint' : 'text-pop-amber'}>
						{row.status}
					</span>
					<span class="font-mono text-muted-foreground tabular-nums">{row.p50}</span>
					<span class="font-mono text-muted-foreground tabular-nums">{row.p95}</span>
					<span class="font-mono text-muted-foreground tabular-nums">{row.p99}</span>
					<span class="font-mono text-foreground tabular-nums">{row.rps}</span>
					<span class="font-mono text-muted-foreground tabular-nums">{row.errors}</span>
					<span class="font-mono text-muted-foreground tabular-nums">{row.version}</span>
				</div>
			{/each}
		</div>
	</div>
</ScrollArea>
