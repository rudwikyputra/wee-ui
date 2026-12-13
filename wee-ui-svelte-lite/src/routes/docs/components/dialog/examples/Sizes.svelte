<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';

	const sizes = ['sm', 'md', 'lg'] as const;
</script>

<div class="flex flex-wrap gap-2">
	{#each sizes as size (size)}
		<Dialog
			{size}
			title={`Size ${size}`}
			description="The panel's maximum width changes with size."
		>
			{#snippet trigger()}
				<Button variant="outline">{size}</Button>
			{/snippet}
			<p class="text-sm text-muted-foreground">Press Esc or the close button to close.</p>
		</Dialog>
	{/each}
</div>
