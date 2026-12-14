<script lang="ts">
	import { ChevronDown } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	let showToolbar = $state(true);
	let showLineNumbers = $state(true);
	let wordWrap = $state(false);

	const items = $derived<DropdownMenuEntry[]>([
		{
			type: 'group',
			heading: 'Editor panels',
			items: [
				{
					type: 'checkbox',
					id: 'toolbar',
					label: 'Status bar',
					checked: showToolbar,
					shortcut: ['⌘', 'B'],
					onCheckedChange: (checked) => (showToolbar = checked)
				},
				{
					type: 'checkbox',
					id: 'line-numbers',
					label: 'Line numbers',
					checked: showLineNumbers,
					onCheckedChange: (checked) => (showLineNumbers = checked)
				},
				{
					type: 'checkbox',
					id: 'word-wrap',
					label: 'Word wrap',
					checked: wordWrap,
					shortcut: ['⌥', 'Z'],
					onCheckedChange: (checked) => (wordWrap = checked)
				}
			]
		}
	]);

	const activeOptions = $derived(
		[
			showToolbar && 'Status bar',
			showLineNumbers && 'Line numbers',
			wordWrap && 'Word wrap'
		].filter((v): v is string => Boolean(v))
	);
</script>

<div class="flex flex-wrap items-center gap-2">
	<DropdownMenu {items} class="min-w-[220px]">
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>
				View
				<ChevronDown class="h-4 w-4 text-muted-foreground" />
			</Button>
		{/snippet}
	</DropdownMenu>

	{#each activeOptions as label (label)}
		<Badge variant="violet">{label}</Badge>
	{/each}
</div>
