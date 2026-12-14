<script lang="ts" module>
	export type UserProfile = {
		name: string;
		email: string;
		role: string;
		initials: string;
	};
</script>

<script lang="ts">
	import { ChevronsUpDown, Command, LogOut, Moon, Settings, Sun, User } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';
	import { theme } from '#lib/stores/theme.svelte.js';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		user: UserProfile;
		onOpenCommandPalette?: () => void;
		onAction?: (action: string) => void;
		class?: string;
	};

	let { user, onOpenCommandPalette, onAction, class: className = '' }: Props = $props();

	const items = $derived<DropdownMenuEntry[]>([
		{
			id: 'toggle-theme',
			label: theme.resolved === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
			icon: theme.resolved === 'dark' ? Sun : Moon,
			iconClass: theme.resolved === 'dark' ? 'text-pop-amber' : undefined,
			onSelect: () => {
				theme.toggle();
				onAction?.('toggle-theme');
			}
		},
		{
			id: 'command-palette',
			label: 'Command Palette',
			icon: Command,
			shortcut: '⌘K',
			onSelect: () => {
				onOpenCommandPalette?.();
				onAction?.('command-palette');
			}
		},
		{
			id: 'settings',
			label: 'Profile & Settings',
			icon: Settings,
			badge: 'Pro',
			disabled: true
		},
		{ type: 'separator', id: 'sep-sign-out' },
		{
			id: 'sign-out',
			label: 'Sign out',
			icon: LogOut,
			destructive: true,
			onSelect: () => onAction?.('sign-out')
		}
	]);
</script>

<DropdownMenu {items} align="end" sideOffset={8} class="min-w-[220px]">
	{#snippet trigger({ props })}
		<button
			type="button"
			{...props}
			class={cn(
				'inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface-subtle/70 p-0.5 text-left transition-all duration-150 hover:border-primary/40 hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none active:scale-[0.98] md:py-1 md:pr-2.5 md:pl-1',
				className
			)}
			aria-label="Open user menu"
		>
			<span
				class="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/12 text-xs font-semibold text-primary"
			>
				{#if user.initials}
					{user.initials}
				{:else}
					<User class="h-3.5 w-3.5" />
				{/if}
				<span
					class="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full bg-pop-mint ring-2 ring-surface"
					aria-hidden="true"
				></span>
			</span>

			<span class="hidden max-w-[120px] truncate text-xs font-medium text-foreground md:inline">
				{user.name}
			</span>
			<ChevronsUpDown class="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground md:block" />
		</button>
	{/snippet}

	{#snippet header()}
		<div class="px-2.5 py-2">
			<div class="flex items-center justify-between gap-2">
				<p class="truncate text-sm font-semibold text-foreground">{user.name}</p>
				<Badge variant="violet" class="shrink-0 px-1.5 py-0 text-[10px]">{user.role}</Badge>
			</div>
			<p class="mt-0.5 truncate text-xs text-muted-foreground">{user.email}</p>
		</div>
	{/snippet}
</DropdownMenu>
