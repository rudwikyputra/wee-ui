<script lang="ts">
	import Progress, { type ProgressColor } from '#lib/components/ui/Progress.svelte';

	const bars: { color: ProgressColor; label: string; value: number }[] = [
		{ color: 'primary', label: 'Primary', value: 78 },
		{ color: 'mint', label: 'Mint', value: 92 },
		{ color: 'amber', label: 'Amber', value: 64 },
		{ color: 'coral', label: 'Coral', value: 36 },
		{ color: 'sky', label: 'Sky', value: 52 }
	];
</script>

<div class="w-full max-w-sm space-y-3">
	{#each bars as bar (bar.color)}
		<Progress value={bar.value} color={bar.color} label={bar.label} showValue />
	{/each}
</div>
