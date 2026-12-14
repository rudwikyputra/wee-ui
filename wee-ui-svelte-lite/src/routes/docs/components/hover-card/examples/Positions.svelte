<script lang="ts">
	import HoverCard from '#lib/components/ui/HoverCard.svelte';

	const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<div class="flex flex-wrap gap-4 text-sm">
	{#each sides as side (side)}
		<HoverCard {side} class="w-48">
			{#snippet trigger({ props })}
				<a
					href={`https://example.com/${side}`}
					class="font-medium text-primary underline-offset-4 hover:underline"
					{...props}
				>
					{side}
				</a>
			{/snippet}
			<p class="text-muted-foreground">Opens on the {side}.</p>
		</HoverCard>
	{/each}
</div>
