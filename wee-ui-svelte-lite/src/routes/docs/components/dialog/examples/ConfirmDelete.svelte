<script lang="ts">
	import { Trash2 } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';

	let open = $state(false);
	let deleted = $state(false);

	function confirm() {
		deleted = true;
		open = false;
	}
</script>

{#if deleted}
	<div class="flex flex-col items-center gap-2">
		<p class="text-sm text-muted-foreground">Project deleted.</p>
		<Button variant="ghost" size="sm" onclick={() => (deleted = false)}>Undo</Button>
	</div>
{:else}
	<Dialog
		bind:open
		size="sm"
		title="Delete this project?"
		description="Its pages and files go with it. This can't be undone."
	>
		{#snippet trigger()}
			<Button variant="destructive"><Trash2 class="h-4 w-4" />Delete project</Button>
		{/snippet}
		{#snippet footer()}
			<Button variant="ghost" size="sm" onclick={() => (open = false)}>Keep it</Button>
			<Button variant="destructive" size="sm" onclick={confirm}>Delete</Button>
		{/snippet}
	</Dialog>
{/if}
