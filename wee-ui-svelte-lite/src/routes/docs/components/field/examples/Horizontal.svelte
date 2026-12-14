<script lang="ts">
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const regions: SelectItem[] = [
		{ value: 'sin', label: 'Singapore (ap-southeast-1)' },
		{ value: 'iad', label: 'US East (us-east-1)' },
		{ value: 'fra', label: 'Frankfurt (eu-central-1)' }
	];

	let project = $state('Wee Dashboard');
	let region = $state('sin');
</script>

<div class="w-full max-w-lg space-y-4">
	<Field label="Project name" orientation="horizontal" required hint="Visible to all team members.">
		{#snippet children(field)}
			<Input
				id={field.id}
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={project}
			/>
		{/snippet}
	</Field>

	<Field
		label="Primary region"
		orientation="horizontal"
		hint="Closest edge node for database reads."
	>
		{#snippet children(field)}
			<Select
				id={field.id}
				items={regions}
				aria-describedby={field.describedBy}
				disabled={field.disabled}
				bind:value={region}
			/>
		{/snippet}
	</Field>
</div>
