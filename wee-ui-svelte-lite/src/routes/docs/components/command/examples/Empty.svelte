<script lang="ts">
	import { Plus, RotateCcw, Search } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';

	const starterItems: CommandEntry[] = [
		{
			id: 'new-project',
			label: 'Create project',
			description: 'Start from a clean SaaS dashboard template',
			group: 'Workspace',
			shortcut: ['⌘', 'N'],
			icon: Plus
		},
		{
			id: 'find-files',
			label: 'Find component',
			description: 'Jump to any UI primitive in src/lib',
			group: 'Workspace',
			shortcut: '/',
			icon: Search
		}
	];

	let loaded = $state(false);
	const items = $derived(loaded ? starterItems : []);
</script>

<div class="flex w-full max-w-lg flex-col items-center gap-3">
	<Command {items} emptyText="No workspace commands found.">
		{#snippet empty()}
			<div class="flex flex-col items-center justify-center px-4 py-10 text-center">
				<div
					class="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-muted-foreground"
					aria-hidden="true"
				>
					<Search class="h-4 w-4" />
				</div>
				<p class="text-sm font-medium text-foreground">No matching commands</p>
				<p class="mt-0.5 text-xs text-muted-foreground">
					Load starter commands or try a different keyword.
				</p>
				{#if !loaded}
					<Button variant="outline" size="sm" class="mt-4" onclick={() => (loaded = true)}>
						<Plus class="h-3.5 w-3.5" />
						Load starter commands
					</Button>
				{/if}
			</div>
		{/snippet}
	</Command>

	{#if loaded}
		<Button variant="ghost" size="sm" onclick={() => (loaded = false)}>
			<RotateCcw class="h-3.5 w-3.5" />
			Reset to empty
		</Button>
	{/if}
</div>
