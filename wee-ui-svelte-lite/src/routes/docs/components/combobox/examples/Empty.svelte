<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const templates: ComboboxItem[] = [
		{ value: 'saas', label: 'SaaS Dashboard' },
		{ value: 'analytics', label: 'Analytics Overview' },
		{ value: 'billing', label: 'Billing Portal' }
	];

	let template = $state('');
	let webhook = $state('');
</script>

<div class="w-full max-w-xs space-y-4">
	<Combobox
		label="Starter template"
		placeholder="Search templates..."
		items={templates}
		bind:value={template}
		emptyText="No templates match your search."
		hint="Try typing a missing keyword like 'mobile'."
	/>

	<Combobox
		label="Webhook endpoint"
		placeholder="Select an endpoint..."
		items={[]}
		bind:value={webhook}
		emptyText="No webhook endpoints configured yet."
	/>
</div>
