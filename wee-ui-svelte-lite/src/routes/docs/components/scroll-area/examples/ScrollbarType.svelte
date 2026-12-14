<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import ScrollArea, { type ScrollAreaType } from '#lib/components/ui/ScrollArea.svelte';

	const modes: ScrollAreaType[] = ['hover', 'scroll', 'auto', 'always'];
	let selected = $state<ScrollAreaType>('hover');

	const items = Array.from({ length: 16 }, (_, i) => ({
		id: `deploy-${i + 1}`,
		label: `Deployment #${1042 - i}`
	}));
</script>

<div class="w-full max-w-sm space-y-3">
	<div class="flex flex-wrap gap-1.5" role="group" aria-label="Scrollbar visibility type">
		{#each modes as mode (mode)}
			<Button
				size="sm"
				variant={selected === mode ? 'primary' : 'outline'}
				aria-pressed={selected === mode}
				onclick={() => (selected = mode)}
			>
				{mode}
			</Button>
		{/each}
	</div>
	<ScrollArea type={selected} class="h-48 rounded-xl border border-border bg-surface">
		<div class="divide-y divide-border">
			{#each items as item (item.id)}
				<div class="px-4 py-2.5 font-mono text-xs text-foreground tabular-nums">
					{item.label}
				</div>
			{/each}
		</div>
	</ScrollArea>
</div>
