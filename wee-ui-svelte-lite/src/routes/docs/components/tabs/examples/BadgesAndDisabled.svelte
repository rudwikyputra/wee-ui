<script lang="ts">
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';

	const items: TabItem[] = [
		{ value: 'all', label: 'All', badge: '128' },
		{ value: 'open', label: 'Open', badge: '12' },
		{ value: 'closed', label: 'Closed' },
		{ value: 'archived', label: 'Archived', disabled: true }
	];

	let value = $state('all');
</script>

<Tabs {items} bind:value class="w-auto" />
