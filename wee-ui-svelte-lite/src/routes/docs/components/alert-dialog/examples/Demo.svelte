<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AlertDialog from '#lib/components/ui/AlertDialog.svelte';

	let published = $state(false);
</script>

<div class="flex flex-wrap items-center gap-3">
	<AlertDialog
		title="Publish this report?"
		description="Anyone in your workspace will be able to view and export it."
		confirmLabel="Publish"
		onConfirm={() => (published = true)}
	>
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>Publish report</Button>
		{/snippet}
	</AlertDialog>

	{#if published}
		<Badge variant="mint" dot>Published</Badge>
	{/if}
</div>
