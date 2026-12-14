<script lang="ts">
	import { Download, Plus, Search, Settings, Sparkles, Users } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';

	let paletteOpen = $state(false);
	let lastAction = $state('Ready');

	const commands: CommandEntry[] = [
		{
			id: 'new-report',
			label: 'New analytics report',
			description: 'Create a weekly revenue and cohort summary',
			group: 'Quick Actions',
			shortcut: 'N',
			icon: Plus
		},
		{
			id: 'invite-teammate',
			label: 'Invite teammate',
			description: 'Send a workspace invitation link',
			group: 'Quick Actions',
			shortcut: ['⌘', 'I'],
			icon: Users
		},
		{
			id: 'export-csv',
			label: 'Export invoices CSV',
			description: 'Download settled transactions from this month',
			group: 'Quick Actions',
			icon: Download
		},
		{
			id: 'ai-notes',
			label: 'Draft release digest',
			description: 'Summarize recent product updates',
			group: 'Tools',
			badge: 'Beta',
			icon: Sparkles
		},
		{
			id: 'workspace-settings',
			label: 'Workspace settings',
			group: 'Tools',
			shortcut: ['⌘', ','],
			icon: Settings
		}
	];

	function runCommand(label: string) {
		lastAction = label;
	}
</script>

<Card class="w-full max-w-2xl">
	<div class="flex flex-wrap items-center justify-between gap-3">
		<div>
			<p class="text-sm font-semibold tracking-tight text-foreground">Workspace Quick Actions</p>
			<p class="text-xs text-muted-foreground">
				Last run: <span class="font-mono text-foreground tabular-nums">{lastAction}</span>
			</p>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			<Button size="sm" onclick={() => runCommand('New analytics report')}>
				<Plus class="h-3.5 w-3.5" />
				New report
			</Button>
			<Button variant="outline" size="sm" onclick={() => runCommand('Invite teammate')}>
				<Users class="h-3.5 w-3.5" />
				Invite
			</Button>
			<Button variant="secondary" size="sm" onclick={() => (paletteOpen = true)}>
				<Search class="h-3.5 w-3.5" />
				All commands
				<span class="ml-0.5 inline-flex items-center gap-0.5">
					<Kbd size="sm">⌘</Kbd><Kbd size="sm">K</Kbd>
				</span>
			</Button>
		</div>
	</div>
</Card>

<Command
	dialog
	bind:open={paletteOpen}
	title="Workspace Quick Actions"
	items={commands}
	onSelect={(item) => runCommand(item.label)}
/>
