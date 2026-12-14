<script lang="ts">
	import { FileText, FolderPlus, Moon, Search, Settings, Sparkles } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';

	let open = $state(false);
	let lastAction = $state('');

	const items: CommandEntry[] = [
		{
			id: 'search-docs',
			label: 'Search documentation',
			description: 'Find guides, tokens and API references',
			group: 'Navigation',
			shortcut: '/',
			icon: Search
		},
		{
			id: 'new-doc',
			label: 'Create new page',
			description: 'Add a blank markdown document',
			group: 'Actions',
			shortcut: ['⌘', 'N'],
			icon: FileText
		},
		{
			id: 'new-folder',
			label: 'New collection',
			description: 'Group related pages into a sidebar section',
			group: 'Actions',
			icon: FolderPlus
		},
		{
			id: 'theme',
			label: 'Toggle dark appearance',
			description: 'Switch between Warm Paper and Deep Charcoal',
			group: 'Preferences',
			shortcut: 'T',
			icon: Moon
		},
		{
			id: 'settings',
			label: 'Open workspace settings',
			group: 'Preferences',
			icon: Settings
		},
		{
			id: 'changelog',
			label: 'View release notes',
			group: 'Preferences',
			badge: 'v1.2',
			icon: Sparkles
		}
	];
</script>

<div class="flex flex-col items-center gap-3">
	<Button variant="outline" onclick={() => (open = true)}>
		<span>Open command menu</span>
		<span class="ml-1 inline-flex items-center gap-0.5">
			<Kbd size="sm">⌘</Kbd><Kbd size="sm">K</Kbd>
		</span>
	</Button>

	{#if lastAction}
		<p class="text-xs text-muted-foreground">
			Ran <span class="font-medium text-foreground">{lastAction}</span>
		</p>
	{/if}
</div>

<Command
	dialog
	bind:open
	title="Workspace commands"
	{items}
	onSelect={(item) => (lastAction = item.label)}
/>
