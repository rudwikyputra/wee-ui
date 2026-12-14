<script lang="ts">
	import Spinner, { type SpinnerSize } from '#lib/components/ui/Spinner.svelte';

	const sizes: { size: SpinnerSize; label: string }[] = [
		{ size: 'sm', label: 'sm (16px)' },
		{ size: 'md', label: 'md (20px)' },
		{ size: 'lg', label: 'lg (32px)' }
	];
</script>

<div class="flex flex-wrap items-center gap-8">
	{#each sizes as item (item.size)}
		<div class="flex flex-col items-center gap-2">
			<Spinner size={item.size} class="text-primary" />
			<span class="font-mono text-xs text-muted-foreground">{item.label}</span>
		</div>
	{/each}
</div>
