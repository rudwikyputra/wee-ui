<script lang="ts">
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';
	import Separator from '#lib/components/ui/Separator.svelte';

	const tags = Array.from({ length: 24 }, (_, i) => `v1.${24 - i}.0`);
</script>

<div class="w-full max-w-xs rounded-xl border border-border bg-surface">
	<div class="border-b border-border px-4 py-3">
		<h3 class="text-sm font-semibold text-foreground">Tags</h3>
	</div>
	<ScrollArea class="h-60">
		<div class="px-4 py-2">
			{#each tags as tag, index (tag)}
				{#if index > 0}
					<Separator class="my-2" />
				{/if}
				<div class="py-1 font-mono text-xs text-foreground tabular-nums">{tag}</div>
			{/each}
		</div>
	</ScrollArea>
</div>
