<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const items: RadioGroupItem[] = [
		{
			value: 'standard',
			label: 'Standard',
			description: '2 vCPU, 4 GB RAM for staging apps.'
		},
		{
			value: 'performance',
			label: 'Performance',
			badge: 'Popular',
			description: '4 vCPU, 16 GB RAM for production traffic.'
		},
		{
			value: 'dedicated',
			label: 'Dedicated',
			description: '8 vCPU, 32 GB RAM with isolated nodes.'
		}
	];

	let value = $state('performance');
</script>

<RadioGroup
	{items}
	bind:value
	variant="card"
	orientation="horizontal"
	aria-label="Compute tier"
	class="max-w-2xl"
/>
