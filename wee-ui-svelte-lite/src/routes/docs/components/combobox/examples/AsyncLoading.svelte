<script lang="ts">
	import { onDestroy } from 'svelte';
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const directory: ComboboxItem[] = [
		{ value: 'ada', label: 'Ada Lovelace', description: 'Systems Architecture' },
		{ value: 'grace', label: 'Grace Hopper', description: 'Compiler Platform' },
		{ value: 'margaret', label: 'Margaret Hamilton', description: 'Flight Reliability' },
		{ value: 'alan', label: 'Alan Turing', description: 'Verification Labs' },
		{ value: 'barbara', label: 'Barbara Liskov', description: 'Distributed Storage' },
		{ value: 'linus', label: 'Linus Torvalds', description: 'Kernel Infrastructure' }
	];

	let results = $state<ComboboxItem[]>(directory.slice(0, 4));
	let loading = $state(false);
	let selectedOwner = $state('');
	let query = $state('');
	let timer: ReturnType<typeof setTimeout> | undefined;

	function handleSearchChange(nextQuery: string) {
		clearTimeout(timer);
		const normalized = nextQuery.trim().toLowerCase();

		if (!normalized) {
			loading = false;
			results = directory.slice(0, 4);
			return;
		}

		loading = true;
		timer = setTimeout(() => {
			results = directory.filter(
				(item) =>
					item.label.toLowerCase().includes(normalized) ||
					item.description?.toLowerCase().includes(normalized)
			);
			loading = false;
		}, 350);
	}

	onDestroy(() => {
		clearTimeout(timer);
	});
</script>

<div class="w-full max-w-xs space-y-2.5">
	<Combobox
		label="Service owner"
		placeholder="Search directory..."
		items={results}
		{loading}
		filterable={false}
		bind:searchValue={query}
		bind:value={selectedOwner}
		onSearchChange={handleSearchChange}
		emptyText="No engineers match that query."
		hint="Type a name or team (for example, 'ada' or 'storage') to trigger a 350ms fetch."
	/>
	<p class="text-xs text-muted-foreground">
		Owner ID: <span class="font-mono text-foreground">{selectedOwner || 'unassigned'}</span>
	</p>
</div>
