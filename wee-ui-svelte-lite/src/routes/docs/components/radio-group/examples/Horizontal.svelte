<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const items: RadioGroupItem[] = [
		{ value: '7d', label: 'Last 7 days' },
		{ value: '30d', label: 'Last 30 days' },
		{ value: '12m', label: 'Last 12 months' }
	];

	let value = $state('30d');
</script>

<RadioGroup {items} bind:value orientation="horizontal" aria-label="Reporting window" />
