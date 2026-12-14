<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AlertDialog from '#lib/components/ui/AlertDialog.svelte';

	let purgedAt = $state<string | null>(null);

	async function handlePurge() {
		await new Promise((resolve) => setTimeout(resolve, 1200));
		purgedAt = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<AlertDialog
		title="Purge edge cache?"
		description="All cached pages will be revalidated on the next request. This usually takes a few seconds."
		confirmLabel="Purge cache"
		onConfirm={handlePurge}
	>
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>Purge cache</Button>
		{/snippet}
	</AlertDialog>

	{#if purgedAt}
		<Badge variant="sky">
			Purged at <span class="font-mono tabular-nums">{purgedAt}</span>
		</Badge>
	{/if}
</div>
