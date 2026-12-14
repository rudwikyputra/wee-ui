<script lang="ts">
	import { ChevronDown } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	let lastAction = $state('');

	const items: DropdownMenuEntry[] = [
		{
			type: 'group',
			heading: 'Document',
			items: [
				{ label: 'Rename', onSelect: () => (lastAction = 'Renamed document') },
				{ label: 'Duplicate', onSelect: () => (lastAction = 'Duplicated document') },
				{ label: 'Archive', disabled: true }
			]
		},
		{ type: 'separator' },
		{
			label: 'Delete',
			destructive: true,
			onSelect: () => (lastAction = 'Moved to trash')
		}
	];
</script>

<div class="flex flex-wrap items-center gap-3">
	<DropdownMenu {items}>
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>
				Actions
				<ChevronDown class="h-4 w-4 text-muted-foreground" />
			</Button>
		{/snippet}
	</DropdownMenu>

	{#if lastAction}
		<span class="text-xs text-muted-foreground">{lastAction}</span>
	{/if}
</div>
