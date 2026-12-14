<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	let labels = $state<ComboboxItem[]>([
		{ value: 'bug', label: 'Bug' },
		{ value: 'feature', label: 'Feature' },
		{ value: 'enhancement', label: 'Enhancement' },
		{ value: 'documentation', label: 'Documentation' }
	]);

	let selectedLabels = $state<string[]>(['feature']);

	function handleCreate(query: string): ComboboxItem {
		const slug = query
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/(^-|-$)/g, '');
		const item: ComboboxItem = {
			value: slug || query,
			label: query
		};
		labels = [...labels, item];
		return item;
	}
</script>

<div class="w-full max-w-sm space-y-2.5">
	<Combobox
		type="multiple"
		label="Issue labels"
		placeholder="Select or create labels..."
		searchPlaceholder="Type a new label..."
		items={labels}
		creatable
		onCreate={handleCreate}
		bind:value={selectedLabels}
		hint="Type a label that does not exist yet to create and select it."
	/>
	<p class="text-xs text-muted-foreground">
		Selected:
		<span class="font-mono text-foreground">
			{selectedLabels.length > 0 ? selectedLabels.join(', ') : 'none'}
		</span>
	</p>
</div>
