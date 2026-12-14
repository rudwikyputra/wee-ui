<script lang="ts">
	import {
		Code,
		Download,
		FileText,
		FolderInput,
		Link2,
		Share2,
		SlidersHorizontal
	} from 'lucide-svelte';
	import ContextMenu, { type ContextMenuEntry } from '#lib/components/ui/ContextMenu.svelte';

	let sortOrder = $state('updated');
	let notice = $state('Right-click to explore nested submenus.');

	const items: ContextMenuEntry[] = $derived([
		{
			type: 'sub',
			label: 'Export as',
			icon: Download,
			items: [
				{
					label: 'PDF document',
					icon: FileText,
					onSelect: () => (notice = 'Exported as PDF document')
				},
				{
					label: 'JSON schema',
					icon: Code,
					onSelect: () => (notice = 'Exported as JSON schema')
				},
				{ type: 'separator' },
				{
					type: 'sub',
					label: 'Share link',
					icon: Share2,
					items: [
						{
							label: 'Copy public URL',
							icon: Link2,
							onSelect: () => (notice = 'Copied public URL')
						},
						{
							label: 'Move to shared folder',
							icon: FolderInput,
							onSelect: () => (notice = 'Moved to shared folder')
						}
					]
				}
			]
		},
		{
			type: 'sub',
			label: 'Sort items',
			icon: SlidersHorizontal,
			items: [
				{
					type: 'radio-group',
					label: 'Order by',
					value: sortOrder,
					items: [
						{ value: 'name', label: 'Name' },
						{ value: 'updated', label: 'Last modified' },
						{ value: 'size', label: 'File size' }
					],
					onValueChange: (value) => {
						sortOrder = value;
						notice = `Sorted by ${value}`;
					}
				}
			]
		}
	]);
</script>

<div class="w-full max-w-sm space-y-2.5">
	<ContextMenu {items}>
		<div
			class="flex h-32 w-full flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border bg-surface px-4 text-center transition-colors hover:border-primary/40"
		>
			<p class="text-sm font-medium text-foreground">Project collection</p>
			<p class="text-xs text-muted-foreground">Hover or press → on items with chevrons</p>
		</div>
	</ContextMenu>
	<p class="text-center text-xs text-muted-foreground">{notice}</p>
</div>
