<script lang="ts" module>
	export type UserProfile = {
		name: string;
		email: string;
		role: string;
		initials: string;
	};
</script>

<script lang="ts">
	import { DropdownMenu } from 'bits-ui';
	import { ChevronsUpDown, Command, LogOut, Moon, Settings, Sun, User } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { theme } from '#lib/stores/theme.svelte.ts';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		user: UserProfile;
		onOpenCommandPalette?: () => void;
		onAction?: (action: string) => void;
		class?: string;
	};

	let { user, onOpenCommandPalette, onAction, class: className = '' }: Props = $props();
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger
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
	</DropdownMenu.Trigger>

	<DropdownMenu.Portal>
		<DropdownMenu.Content
			align="end"
			sideOffset={8}
			class="z-50 min-w-[220px] rounded-xl border border-border bg-surface p-1.5 text-foreground shadow-lg outline-none"
		>
			<DropdownMenu.Group>
				<DropdownMenu.GroupHeading class="px-2.5 py-2 font-normal">
					<div class="flex items-center justify-between gap-2">
						<p class="truncate text-sm font-semibold text-foreground">{user.name}</p>
						<Badge variant="violet" class="shrink-0 px-1.5 py-0 text-[10px]">{user.role}</Badge>
					</div>
					<p class="mt-0.5 truncate text-xs text-muted-foreground">{user.email}</p>
				</DropdownMenu.GroupHeading>
			</DropdownMenu.Group>

			<DropdownMenu.Separator class="my-1 h-px bg-border" />

			<DropdownMenu.Group>
				<DropdownMenu.Item
					class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors outline-none data-highlighted:bg-surface-subtle"
					onSelect={() => {
						theme.toggle();
						onAction?.('toggle-theme');
					}}
				>
					{#if theme.resolved === 'dark'}
						<Sun class="h-4 w-4 shrink-0 text-pop-amber" />
						<span class="flex-1">Switch to Light Mode</span>
					{:else}
						<Moon class="h-4 w-4 shrink-0 text-muted-foreground" />
						<span class="flex-1">Switch to Dark Mode</span>
					{/if}
				</DropdownMenu.Item>

				<DropdownMenu.Item
					class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-foreground transition-colors outline-none data-highlighted:bg-surface-subtle"
					onSelect={() => {
						onOpenCommandPalette?.();
						onAction?.('command-palette');
					}}
				>
					<Command class="h-4 w-4 shrink-0 text-muted-foreground" />
					<span class="flex-1">Command Palette</span>
					<kbd
						class="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground tabular-nums"
					>
						⌘K
					</kbd>
				</DropdownMenu.Item>

				<DropdownMenu.Item
					disabled
					class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground/60 outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-60"
				>
					<Settings class="h-4 w-4 shrink-0" />
					<span class="flex-1">Profile &amp; Settings</span>
					<Badge variant="violet" class="px-1.5 py-0 text-[10px]">Pro</Badge>
				</DropdownMenu.Item>
			</DropdownMenu.Group>

			<DropdownMenu.Separator class="my-1 h-px bg-border" />

			<DropdownMenu.Item
				class="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-pop-coral transition-colors outline-none data-highlighted:bg-pop-coral/10"
				onSelect={() => onAction?.('sign-out')}
			>
				<LogOut class="h-4 w-4 shrink-0" />
				<span>Sign out</span>
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
