<script lang="ts">
	import {
		CreditCard,
		Download,
		LayoutDashboard,
		Plus,
		Settings,
		Sparkles,
		Users
	} from 'lucide-svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';

	let selectedLabel = $state('');

	const items: CommandEntry[] = [
		{
			id: 'overview',
			label: 'Overview',
			description: 'Jump to live SaaS metrics and activity',
			group: 'Navigation',
			shortcut: ['G', 'O'],
			icon: LayoutDashboard,
			keywords: ['dashboard', 'home', 'metrics']
		},
		{
			id: 'team',
			label: 'Team members',
			description: 'Manage workspace seats and roles',
			group: 'Navigation',
			shortcut: ['G', 'T'],
			icon: Users,
			keywords: ['users', 'invite', 'permissions']
		},
		{
			id: 'billing',
			label: 'Billing & invoices',
			description: 'View subscription plan and payment history',
			group: 'Navigation',
			badge: 'Pro',
			disabled: true,
			icon: CreditCard
		},
		{
			id: 'new-report',
			label: 'New analytics report',
			description: 'Create a fresh weekly executive snapshot',
			group: 'Quick Actions',
			shortcut: 'N',
			icon: Plus
		},
		{
			id: 'export-csv',
			label: 'Export transactions CSV',
			description: 'Download recent ledger entries',
			group: 'Quick Actions',
			icon: Download
		},
		{
			id: 'preferences',
			label: 'Workspace preferences',
			description: 'Configure theme, defaults and webhooks',
			group: 'Settings',
			shortcut: ['⌘', ','],
			icon: Settings
		},
		{
			id: 'ai-summary',
			label: 'Generate AI summary',
			description: 'Draft release highlights from recent commits',
			group: 'Settings',
			badge: 'New',
			icon: Sparkles
		}
	];
</script>

<div class="flex w-full max-w-lg flex-col items-center gap-3">
	<Command {items} onSelect={(item) => (selectedLabel = item.label)} />

	{#if selectedLabel}
		<p class="text-xs text-muted-foreground">
			Selected: <span class="font-medium text-foreground">{selectedLabel}</span>
		</p>
	{/if}
</div>
