<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const tags: ComboboxItem[] = [
		{ value: 'design-system', label: 'Design System' },
		{ value: 'accessibility', label: 'Accessibility' },
		{ value: 'performance', label: 'Performance' },
		{ value: 'svelte-5', label: 'Svelte 5' },
		{ value: 'tailwind', label: 'Tailwind CSS' },
		{ value: 'typescript', label: 'TypeScript' }
	];

	let selectedTags = $state<string[]>(['svelte-5', 'accessibility']);
</script>

<div class="w-full max-w-sm space-y-2.5">
	<Combobox
		type="multiple"
		label="Topics"
		placeholder="Select topics..."
		searchPlaceholder="Add topic..."
		items={tags}
		bind:value={selectedTags}
		hint="Press Backspace on an empty input to remove the last chip."
	/>
	<p class="text-xs text-muted-foreground">
		Selected ({selectedTags.length}):
		<span class="font-mono text-foreground">
			{selectedTags.length > 0 ? selectedTags.join(', ') : 'none'}
		</span>
	</p>
</div>
