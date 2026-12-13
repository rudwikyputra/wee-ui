<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Popover from '#lib/components/ui/Popover.svelte';

	const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<div class="flex flex-wrap gap-2">
	{#each sides as side (side)}
		<Popover {side} label={`Popover on the ${side}`} class="w-auto">
			{#snippet trigger({ props })}
				<Button variant="outline" {...props}>{side}</Button>
			{/snippet}
			<p class="text-muted-foreground">Opens on the {side}.</p>
		</Popover>
	{/each}
</div>
