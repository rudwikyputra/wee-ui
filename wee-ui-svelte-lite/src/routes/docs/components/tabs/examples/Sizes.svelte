<script lang="ts">
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';

	const items: TabItem[] = [
		{ value: 'day', label: 'Day' },
		{ value: 'week', label: 'Week' },
		{ value: 'month', label: 'Month' }
	];

	let small = $state('week');
	let medium = $state('week');
</script>

<div class="flex flex-col items-center gap-4">
	<Tabs {items} bind:value={small} size="sm" class="w-auto" />
	<Tabs {items} bind:value={medium} size="md" class="w-auto" />
</div>
