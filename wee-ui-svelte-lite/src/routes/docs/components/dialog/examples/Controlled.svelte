<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';

	let open = $state(false);
</script>

<div class="flex flex-col items-center gap-2">
	<Button onclick={() => (open = true)}>Open from anywhere</Button>
	<p class="text-xs text-muted-foreground">open = {open}</p>
</div>

<Dialog
	bind:open
	title="Opened by state"
	description="No trigger snippet: the page owns the open state."
>
	<p class="text-sm text-muted-foreground">Set open from a menu item, a shortcut or a URL.</p>
	{#snippet footer()}
		<Button size="sm" onclick={() => (open = false)}>Done</Button>
	{/snippet}
</Dialog>
