<script lang="ts">
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const items: SelectItem[] = [
		{ value: 'starter', label: 'Starter' },
		{ value: 'growth', label: 'Growth' },
		{ value: 'enterprise', label: 'Enterprise' }
	];

	let plan = $state('');
</script>

<Select
	class="w-full max-w-xs"
	label="Billing plan"
	placeholder="Select a plan..."
	{items}
	bind:value={plan}
	error={plan ? undefined : 'Choose a plan before continuing.'}
/>
