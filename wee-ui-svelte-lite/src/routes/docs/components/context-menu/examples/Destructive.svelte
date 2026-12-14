<script lang="ts">
	import { Archive, Pencil, Star, Trash2 } from 'lucide-svelte';
	import ContextMenu, { type ContextMenuEntry } from '#lib/components/ui/ContextMenu.svelte';

	let status = $state('Right-click to inspect destructive and disabled items.');

	const items: ContextMenuEntry[] = [
		{ label: 'Add to favorites', icon: Star, onSelect: () => (status = 'Added to favorites') },
		{ label: 'Rename', icon: Pencil, onSelect: () => (status = 'Renamed entry') },
		{
			label: 'Archive',
			icon: Archive,
			disabled: true,
			onSelect: () => (status = 'Archived entry')
		},
		{ type: 'separator' },
		{
			label: 'Delete permanently',
			icon: Trash2,
			shortcut: ['⌘', '⌫'],
			destructive: true,
			onSelect: () => (status = 'Deleted entry permanently')
		}
	];
</script>

<div class="w-full max-w-sm space-y-2.5">
	<ContextMenu {items}>
		<div
			class="flex h-32 w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border bg-surface px-4 text-center transition-colors hover:border-pop-coral/40"
		>
			<p class="text-sm font-medium text-foreground">Draft invoice</p>
			<p class="text-xs text-muted-foreground">Right-click for destructive action styling</p>
		</div>
	</ContextMenu>
	<p class="text-center text-xs text-muted-foreground">{status}</p>
</div>
