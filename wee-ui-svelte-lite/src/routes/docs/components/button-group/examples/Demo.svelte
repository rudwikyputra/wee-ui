<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';

	let range = $state<'day' | 'week' | 'month'>('week');

	const ranges: { value: 'day' | 'week' | 'month'; label: string }[] = [
		{ value: 'day', label: 'Day' },
		{ value: 'week', label: 'Week' },
		{ value: 'month', label: 'Month' }
	];
</script>

<ButtonGroup aria-label="Timeframe">
	{#each ranges as item (item.value)}
		<Button
			variant={range === item.value ? 'secondary' : 'outline'}
			aria-pressed={range === item.value}
			onclick={() => (range = item.value)}
		>
			{item.label}
		</Button>
	{/each}
</ButtonGroup>
