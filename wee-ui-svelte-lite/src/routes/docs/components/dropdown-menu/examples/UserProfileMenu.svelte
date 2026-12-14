<script lang="ts">
	import { ChevronDown, CreditCard, ExternalLink, LogOut, Settings, User } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	let status = $state('');

	const items: DropdownMenuEntry[] = [
		{
			type: 'group',
			heading: 'Account',
			items: [
				{
					label: 'Profile',
					icon: User,
					shortcut: ['⇧', '⌘', 'P'],
					onSelect: () => (status = 'Opened profile')
				},
				{
					label: 'Billing',
					icon: CreditCard,
					badge: 'Pro',
					onSelect: () => (status = 'Opened billing')
				},
				{
					label: 'Preferences',
					icon: Settings,
					shortcut: ['⌘', ','],
					onSelect: () => (status = 'Opened preferences')
				}
			]
		},
		{ type: 'separator' },
		{
			label: 'Documentation',
			icon: ExternalLink,
			onSelect: () => (status = 'Opened docs')
		},
		{
			label: 'Sign out',
			icon: LogOut,
			destructive: true,
			onSelect: () => (status = 'Signed out')
		}
	];
</script>

<div class="flex flex-wrap items-center gap-3">
	<DropdownMenu {items} align="start" class="min-w-[230px]">
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>
				Nadia Rahma
				<ChevronDown class="h-4 w-4 text-muted-foreground" />
			</Button>
		{/snippet}

		{#snippet header()}
			<div class="px-2.5 py-2">
				<div class="flex items-center justify-between gap-2">
					<p class="truncate text-sm font-semibold text-foreground">Nadia Rahma</p>
					<Badge variant="violet" class="shrink-0 px-1.5 py-0 text-[10px]">Admin</Badge>
				</div>
				<p class="mt-0.5 truncate text-xs text-muted-foreground">nadia@weeui.dev</p>
			</div>
		{/snippet}
	</DropdownMenu>

	{#if status}
		<span class="text-xs text-muted-foreground">{status}</span>
	{/if}
</div>
