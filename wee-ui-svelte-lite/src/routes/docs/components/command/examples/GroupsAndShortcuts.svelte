<script lang="ts">
	import { Bell, Calendar, Download, Key, Plus, Settings, User } from 'lucide-svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';

	const items: CommandEntry[] = [
		{
			id: 'profile',
			label: 'Profile',
			description: 'Update display name and avatar',
			group: 'Account',
			shortcut: ['⌘', 'P'],
			icon: User,
			keywords: ['account', 'avatar']
		},
		{
			id: 'notifications',
			label: 'Notification rules',
			description: 'Choose email and Slack digest triggers',
			group: 'Account',
			shortcut: ['G', 'N'],
			icon: Bell,
			keywords: ['alerts', 'email']
		},
		{
			id: 'api-keys',
			label: 'API tokens',
			description: 'Rotate personal and CI access keys',
			group: 'Account',
			badge: 'Admin',
			icon: Key,
			keywords: ['secret', 'auth']
		},
		{
			id: 'new-event',
			label: 'Schedule report',
			description: 'Send recurring CSV summaries every Monday',
			group: 'Automation',
			shortcut: ['⇧', '⌘', 'S'],
			icon: Calendar
		},
		{
			id: 'create-webhook',
			label: 'Add webhook endpoint',
			group: 'Automation',
			shortcut: 'W',
			icon: Plus
		},
		{
			id: 'export-audit',
			label: 'Download audit log',
			group: 'Automation',
			disabled: true,
			badge: 'Pro',
			icon: Download
		},
		{
			id: 'general-settings',
			label: 'General settings',
			group: 'System',
			shortcut: ['⌘', ','],
			icon: Settings
		}
	];
</script>

<Command {items} placeholder="Search by label, group or keyword..." />
