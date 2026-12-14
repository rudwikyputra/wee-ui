<script lang="ts">
	import { Clipboard, Copy, Pencil, Scissors, Sparkles } from 'lucide-svelte';
	import ContextMenu, { type ContextMenuEntry } from '#lib/components/ui/ContextMenu.svelte';

	let selected = $state('Right-click to view grouped keyboard shortcuts.');

	const items: ContextMenuEntry[] = [
		{
			type: 'group',
			heading: 'Clipboard',
			items: [
				{
					label: 'Cut',
					icon: Scissors,
					shortcut: ['⌘', 'X'],
					onSelect: () => (selected = 'Cut selection')
				},
				{
					label: 'Copy',
					icon: Copy,
					shortcut: ['⌘', 'C'],
					onSelect: () => (selected = 'Copied selection')
				},
				{
					label: 'Paste',
					icon: Clipboard,
					shortcut: ['⌘', 'V'],
					onSelect: () => (selected = 'Pasted from clipboard')
				}
			]
		},
		{ type: 'separator' },
		{
			label: 'Rename',
			icon: Pencil,
			shortcut: 'F2',
			onSelect: () => (selected = 'Editing label')
		},
		{
			label: 'Quick actions',
			icon: Sparkles,
			shortcut: ['⌘', 'K'],
			onSelect: () => (selected = 'Opened quick actions')
		}
	];
</script>

<div class="w-full max-w-sm space-y-2.5">
	<ContextMenu {items}>
		<div
			class="flex h-32 w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border bg-surface px-4 text-center transition-colors hover:border-primary/40"
		>
			<p class="text-sm font-medium text-foreground">Canvas layer</p>
			<p class="text-xs text-muted-foreground">Right-click for editing commands</p>
		</div>
	</ContextMenu>
	<p class="text-center text-xs text-muted-foreground">{selected}</p>
</div>
