<script lang="ts">
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const planItems: SelectItem[] = [
		{ value: 'free', label: 'Free' },
		{ value: 'pro', label: 'Pro' },
		{ value: 'enterprise', label: 'Enterprise (SSO required)', disabled: true }
	];

	let region = $state('us-east');
	let plan = $state('pro');
</script>

<div class="w-full max-w-xs space-y-4">
	<Select
		label="Deployment region"
		items={[{ value: 'us-east', label: 'US East (Virginia)' }]}
		bind:value={region}
		disabled
	/>
	<Select
		label="Workspace plan"
		items={planItems}
		bind:value={plan}
		hint="Enterprise is locked on trial workspaces."
	/>
</div>
