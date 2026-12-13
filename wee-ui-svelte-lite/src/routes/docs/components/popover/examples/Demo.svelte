<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Popover from '#lib/components/ui/Popover.svelte';
</script>

<Popover label="Storage usage">
	{#snippet trigger({ props })}
		<Button variant="outline" {...props}>Storage</Button>
	{/snippet}
	<p class="font-medium">Storage</p>
	<p class="mt-1 text-muted-foreground">
		You've used <span class="font-mono tabular-nums">7.4 GB</span> of
		<span class="font-mono tabular-nums">10 GB</span>.
	</p>
	<div class="mt-3 h-2 overflow-hidden rounded-full bg-surface-subtle">
		<div class="h-full w-[74%] rounded-full bg-primary"></div>
	</div>
</Popover>
