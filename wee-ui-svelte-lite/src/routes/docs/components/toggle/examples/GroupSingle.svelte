<script lang="ts">
	import { LayoutGrid, LayoutList, Table2 } from 'lucide-svelte';
	import ToggleGroup, { type ToggleGroupItem } from '#lib/components/ui/ToggleGroup.svelte';

	const views: ToggleGroupItem[] = [
		{ value: 'grid', label: 'Grid', icon: LayoutGrid },
		{ value: 'list', label: 'List', icon: LayoutList },
		{ value: 'table', label: 'Table', icon: Table2 }
	];

	let view = $state('grid');
</script>

<div class="flex flex-col items-center gap-3">
	<ToggleGroup items={views} bind:value={view} aria-label="Layout view" />
	<p class="text-xs text-muted-foreground">
		Selected: <span class="font-mono text-foreground">{view || 'none'}</span>
	</p>
</div>
