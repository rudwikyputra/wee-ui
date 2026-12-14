<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Tooltip from '#lib/components/ui/Tooltip.svelte';

	const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<div class="flex flex-wrap gap-2">
	{#each sides as side (side)}
		<Tooltip {side} arrow text={`On the ${side}`}>
			{#snippet trigger({ props })}
				<Button variant="outline" {...props}>{side}</Button>
			{/snippet}
		</Tooltip>
	{/each}
</div>
