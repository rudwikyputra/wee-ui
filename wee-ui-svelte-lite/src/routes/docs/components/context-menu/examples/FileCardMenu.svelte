<script lang="ts">
	import {
		Copy,
		Download,
		ExternalLink,
		FileText,
		FolderInput,
		Link2,
		Star,
		Trash2
	} from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import ContextMenu, { type ContextMenuEntry } from '#lib/components/ui/ContextMenu.svelte';

	let folder = $state('Finance');
	let starred = $state(true);
	let trashed = $state(false);
	let lastAction = $state('Right-click the file card');

	const items: ContextMenuEntry[] = $derived([
		{
			label: 'Open file',
			icon: ExternalLink,
			shortcut: '↵',
			onSelect: () => (lastAction = 'Opened q4-revenue-forecast.csv')
		},
		{
			label: 'Copy share link',
			icon: Link2,
			shortcut: ['⌘', 'L'],
			onSelect: () => (lastAction = 'Copied share link')
		},
		{
			label: 'Duplicate',
			icon: Copy,
			shortcut: ['⌘', 'D'],
			onSelect: () => (lastAction = `Duplicated into ${folder}`)
		},
		{
			label: 'Download CSV',
			icon: Download,
			onSelect: () => (lastAction = 'Downloading 2.4 MB')
		},
		{ type: 'separator' },
		{
			type: 'checkbox',
			label: 'Starred',
			icon: Star,
			checked: starred,
			onCheckedChange: (checked) => {
				starred = checked;
				lastAction = checked ? 'Starred file' : 'Removed star';
			}
		},
		{
			type: 'sub',
			label: 'Move to folder',
			icon: FolderInput,
			items: [
				{
					type: 'radio-group',
					label: 'Workspace folders',
					value: folder,
					items: [
						{ value: 'Finance', label: 'Finance' },
						{ value: 'Design', label: 'Design' },
						{ value: 'Operations', label: 'Operations' }
					],
					onValueChange: (value) => {
						folder = value;
						lastAction = `Moved to ${value}`;
					}
				}
			]
		},
		{ type: 'separator' },
		{
			label: trashed ? 'Restore file' : 'Move to trash',
			icon: Trash2,
			shortcut: ['⌘', '⌫'],
			destructive: !trashed,
			onSelect: () => {
				trashed = !trashed;
				lastAction = trashed ? 'Moved to trash' : 'Restored from trash';
			}
		}
	]);
</script>

<div class="w-full max-w-md space-y-3">
	<ContextMenu {items}>
		<Card hoverable padding="sm" class={trashed ? 'opacity-65' : ''}>
			<div class="flex items-start justify-between gap-3">
				<div class="flex min-w-0 items-start gap-3">
					<div
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary"
					>
						<FileText class="h-5 w-5" />
					</div>
					<div class="min-w-0">
						<div class="flex items-center gap-1.5">
							<p class="truncate text-sm font-semibold text-foreground">q4-revenue-forecast.csv</p>
							{#if starred}
								<Star class="h-3.5 w-3.5 shrink-0 fill-pop-amber text-pop-amber" />
							{/if}
						</div>
						<p class="mt-0.5 text-xs text-muted-foreground">
							{folder} · <span class="font-mono tabular-nums">2.4 MB</span> · Updated
							<span class="font-mono tabular-nums">14:20</span>
						</p>
					</div>
				</div>
				<Badge variant={trashed ? 'coral' : 'mint'} dot>
					{trashed ? 'Trashed' : 'Synced'}
				</Badge>
			</div>
		</Card>
	</ContextMenu>

	<div class="flex items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
		<span>Selected action</span>
		<Badge variant="violet">{lastAction}</Badge>
	</div>
</div>
