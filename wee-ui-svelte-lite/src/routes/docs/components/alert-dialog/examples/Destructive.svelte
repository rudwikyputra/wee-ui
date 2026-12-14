<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import AlertDialog from '#lib/components/ui/AlertDialog.svelte';

	let revoked = $state(false);
</script>

{#if revoked}
	<div class="flex items-center gap-3">
		<p class="text-sm text-muted-foreground">API key revoked.</p>
		<Button variant="ghost" size="sm" onclick={() => (revoked = false)}>Reset</Button>
	</div>
{:else}
	<AlertDialog
		variant="destructive"
		title="Revoke production API key?"
		description="Requests using this key will fail immediately. You can generate a replacement key afterwards."
		confirmLabel="Revoke key"
		cancelLabel="Keep key"
		onConfirm={() => (revoked = true)}
	>
		{#snippet trigger({ props })}
			<Button variant="destructive" {...props}>Revoke API key</Button>
		{/snippet}
	</AlertDialog>
{/if}
