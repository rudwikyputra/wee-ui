<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const items: RadioGroupItem[] = [
		{ value: 'daily', label: 'Daily digest' },
		{ value: 'weekly', label: 'Weekly summary' },
		{ value: 'monthly', label: 'Monthly report' }
	];

	let value = $state('weekly');
</script>

<RadioGroup {items} bind:value orientation="vertical" aria-label="Email cadence" />
