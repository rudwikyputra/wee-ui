<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Dialog from '#lib/components/ui/Dialog.svelte';

	const sizes = ['sm', 'md', 'lg'] as const;

	let size = $state<(typeof sizes)[number]>('md');
	let open = $state(false);

	function show(next: (typeof sizes)[number]) {
		size = next;
		open = true;
	}
</script>

<div class="flex flex-wrap gap-2">
	{#each sizes as option (option)}
		<Button variant="outline" onclick={() => show(option)}>{option}</Button>
	{/each}
</div>

<Dialog
	bind:open
	{size}
	title={`Size ${size}`}
	description="The panel's maximum width changes with size."
>
	<p class="text-sm text-muted-foreground">Press Esc or the close button to close.</p>
</Dialog>
