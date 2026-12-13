<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Tooltip from '#lib/components/ui/Tooltip.svelte';

	const delays = [0, 300, 1000];
</script>

<div class="flex flex-wrap gap-2">
	{#each delays as delay (delay)}
		<Tooltip {delay} text={`Shown after ${delay} ms`}>
			{#snippet trigger({ props })}
				<Button variant="outline" {...props}>
					<span class="font-mono tabular-nums">{delay}</span> ms
				</Button>
			{/snippet}
		</Tooltip>
	{/each}
</div>
