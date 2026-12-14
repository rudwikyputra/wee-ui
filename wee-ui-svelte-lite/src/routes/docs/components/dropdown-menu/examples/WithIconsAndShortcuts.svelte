<script lang="ts">
	import { ChevronDown, Copy, Download, Pencil, Share2, Trash2 } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	const items: DropdownMenuEntry[] = [
		{
			type: 'group',
			heading: 'File',
			items: [
				{ label: 'Edit details', icon: Pencil, shortcut: ['⌘', 'E'] },
				{ label: 'Duplicate', icon: Copy, shortcut: ['⌘', 'D'] },
				{ label: 'Share link', icon: Share2, badge: 'Beta' },
				{ label: 'Export CSV', icon: Download, shortcut: '⇧⌘E' }
			]
		},
		{ type: 'separator' },
		{ label: 'Delete file', icon: Trash2, shortcut: '⌫', destructive: true }
	];
</script>

<DropdownMenu {items} class="min-w-[230px]">
	{#snippet trigger({ props })}
		<Button variant="outline" {...props}>
			File options
			<ChevronDown class="h-4 w-4 text-muted-foreground" />
		</Button>
	{/snippet}
</DropdownMenu>
