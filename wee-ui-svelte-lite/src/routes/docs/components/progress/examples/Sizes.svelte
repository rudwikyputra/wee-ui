<script lang="ts">
	import Progress, { type ProgressSize } from '#lib/components/ui/Progress.svelte';

	const sizes: { size: ProgressSize; label: string; value: number }[] = [
		{ size: 'sm', label: 'Small', value: 45 },
		{ size: 'md', label: 'Medium', value: 65 },
		{ size: 'lg', label: 'Large', value: 85 }
	];
</script>

<div class="w-full max-w-sm space-y-3">
	{#each sizes as item (item.size)}
		<Progress size={item.size} value={item.value} label={item.label} />
	{/each}
</div>
