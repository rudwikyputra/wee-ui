<script lang="ts">
	import { Copy, Eye, MousePointer, Pencil, Pin, RefreshCw } from 'lucide-svelte';
	import ContextMenu, { type ContextMenuEntry } from '#lib/components/ui/ContextMenu.svelte';

	let pinned = $state(false);
	let lastAction = $state('Right-click inside the box to open the menu.');

	const items: ContextMenuEntry[] = $derived([
		{ label: 'Preview', icon: Eye, onSelect: () => (lastAction = 'Opened preview') },
		{ label: 'Duplicate', icon: Copy, onSelect: () => (lastAction = 'Duplicated item') },
		{ label: 'Rename', icon: Pencil, onSelect: () => (lastAction = 'Renamed item') },
		{ label: 'Refresh', icon: RefreshCw, onSelect: () => (lastAction = 'Refreshed view') },
		{ type: 'separator' },
		{
			type: 'checkbox',
			label: 'Pin to workspace',
			icon: Pin,
			checked: pinned,
			onCheckedChange: (checked) => {
				pinned = checked;
				lastAction = checked ? 'Pinned to workspace' : 'Unpinned from workspace';
			}
		}
	]);
</script>

<div class="w-full max-w-sm space-y-2.5">
	<ContextMenu {items}>
		<div
			class="flex h-36 w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-border bg-surface px-4 text-center transition-colors hover:border-primary/40"
		>
			<MousePointer class="h-5 w-5 text-muted-foreground" />
			<p class="text-sm font-medium text-foreground">Right-click here</p>
			<p class="text-xs text-muted-foreground">Works with mouse, trackpad, or long-press</p>
		</div>
	</ContextMenu>
	<p class="text-center text-xs text-muted-foreground">{lastAction}</p>
</div>
