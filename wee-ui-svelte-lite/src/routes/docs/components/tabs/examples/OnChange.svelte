<script lang="ts">
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';

	const items: TabItem[] = [
		{ value: 'list', label: 'List' },
		{ value: 'board', label: 'Board' },
		{ value: 'calendar', label: 'Calendar' }
	];

	let value = $state('list');
	let changes = $state(0);
</script>

<div class="flex flex-col items-center gap-3">
	<Tabs {items} bind:value onValueChange={() => changes++} class="w-auto" />
	<p class="text-xs text-muted-foreground">View: {value}, changed {changes} times</p>
</div>
