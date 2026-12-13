<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';

	let open = $state(false);
</script>

<Dialog bind:open title="Share this report" description="Anyone with the link can view it.">
	{#snippet trigger()}
		<Button variant="outline">Share</Button>
	{/snippet}

	<p class="rounded-lg border border-border bg-surface-subtle/60 p-3 font-mono text-xs">
		https://example.com/r/q3-summary
	</p>

	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (open = false)}>Cancel</Button>
		<Button size="sm" onclick={() => (open = false)}>Copy link</Button>
	{/snippet}
</Dialog>
