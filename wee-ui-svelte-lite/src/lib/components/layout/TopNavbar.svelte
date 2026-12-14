<script lang="ts" module>
	export type NavbarNotification = {
		id: string;
		title: string;
		description: string;
		timestamp: string;
		unread: boolean;
		tone: 'mint' | 'violet' | 'amber';
	};
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { DropdownMenu } from 'bits-ui';
	import { Bell, CheckCheck, Menu, Search } from 'lucide-svelte';
	import { pageTitles } from '#lib/config/navigation.js';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cn } from '#lib/utils/cn.js';
	import ThemeSwitcher from './ThemeSwitcher.svelte';
	import UserMenu, { type UserProfile } from './UserMenu.svelte';

	type Props = {
		onOpenMobile?: () => void;
		onOpenCommandPalette?: () => void;
		user?: UserProfile;
		notifications?: NavbarNotification[];
	};

	let {
		onOpenMobile,
		onOpenCommandPalette,
		user = {
			name: 'Rudwiky Putra',
			email: 'rudwiky@weeui.dev',
			role: 'Founder · Pro Plan',
			initials: 'RP'
		},
		notifications = []
	}: Props = $props();

	let readIds = $state<string[]>([]);
	let feedbackNotice = $state('');
	let feedbackTimer: ReturnType<typeof setTimeout> | undefined;

	const basePrefix = resolve('').replace(/\/$/, '');

	function normalizePathname(pathname: string): string {
		let p = pathname;
		if (basePrefix && p.startsWith(basePrefix)) {
			p = p.slice(basePrefix.length);
		}
		p = p.replace(/\/+$/, '');
		return p === '' ? '/' : p;
	}

	const currentTitle = $derived(pageTitles[normalizePathname(page.url.pathname)] ?? 'Overview');

	const notificationList = $derived(
		notifications.map((item) => ({
			...item,
			isUnread: item.unread && !readIds.includes(item.id)
		}))
	);

	const unreadCount = $derived(notificationList.filter((item) => item.isUnread).length);

	const toneDotClasses: Record<NavbarNotification['tone'], string> = {
		mint: 'bg-pop-mint',
		violet: 'bg-primary',
		amber: 'bg-pop-amber'
	};

	function markAllRead() {
		readIds = notifications.map((item) => item.id);
	}

	function markOneRead(id: string) {
		if (!readIds.includes(id)) {
			readIds = [...readIds, id];
		}
	}

	function handleUserAction(action: string) {
		if (action === 'sign-out') {
			feedbackNotice = 'Demo session — sign-out is available in Pro';
			if (feedbackTimer) clearTimeout(feedbackTimer);
			feedbackTimer = setTimeout(() => {
				feedbackNotice = '';
			}, 3000);
		}
	}
</script>

<header
	class="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border bg-surface/85 px-4 backdrop-blur-md lg:px-6"
>
	<div class="flex min-w-0 items-center gap-3">
		<Button
			variant="ghost"
			size="icon"
			class="lg:hidden"
			onclick={onOpenMobile}
			aria-label="Open navigation menu"
		>
			<Menu class="h-4 w-4" />
		</Button>

		<div class="flex min-w-0 items-center gap-2 text-sm">
			<span class="hidden text-muted-foreground sm:inline">Wee UI</span>
			<span class="hidden text-border sm:inline">/</span>
			<h1 class="truncate font-semibold tracking-tight text-foreground">{currentTitle}</h1>
		</div>

		{#if feedbackNotice}
			<Badge variant="violet" class="hidden sm:inline-flex">{feedbackNotice}</Badge>
		{/if}
	</div>

	<div class="flex items-center gap-2">
		<button
			type="button"
			onclick={onOpenCommandPalette}
			class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface-subtle/70 text-muted-foreground transition-all duration-150 hover:border-primary/40 hover:text-foreground active:scale-[0.98] sm:hidden"
			aria-label="Open command palette"
		>
			<Search class="h-4 w-4" />
		</button>

		<button
			type="button"
			onclick={onOpenCommandPalette}
			class="hidden h-9 cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-surface-subtle/70 px-3 text-xs text-muted-foreground transition-all duration-150 hover:border-primary/40 hover:text-foreground active:scale-[0.98] sm:inline-flex"
			aria-label="Open command palette"
		>
			<Search class="h-3.5 w-3.5" />
			<span>Quick search...</span>
			<kbd
				class="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground"
			>
				⌘K
			</kbd>
		</button>

		<DropdownMenu.Root>
			<DropdownMenu.Trigger
				class="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-transparent bg-transparent text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:outline-none active:scale-[0.98]"
				aria-label={unreadCount > 0 ? `Notifications (${unreadCount} unread)` : 'Notifications'}
			>
				<Bell class="h-4 w-4" />
				{#if unreadCount > 0}
					<span
						class="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-pop-coral"
						aria-hidden="true"
					></span>
				{/if}
			</DropdownMenu.Trigger>

			<DropdownMenu.Portal>
				<DropdownMenu.Content
					align="end"
					sideOffset={8}
					class="z-50 w-80 rounded-xl border border-border bg-surface p-1.5 text-foreground shadow-lg outline-none"
				>
					<div class="flex items-center justify-between gap-2 px-2.5 py-2">
						<div class="flex items-center gap-2">
							<span class="text-xs font-semibold text-foreground">Notifications</span>
							{#if unreadCount > 0}
								<Badge variant="coral" class="px-1.5 py-0 font-mono text-[10px] tabular-nums">
									{unreadCount} new
								</Badge>
							{/if}
						</div>

						{#if unreadCount > 0}
							<button
								type="button"
								onclick={markAllRead}
								class="inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/10"
							>
								<CheckCheck class="h-3 w-3" />
								<span>Mark all read</span>
							</button>
						{/if}
					</div>

					<DropdownMenu.Separator class="my-1 h-px bg-border" />

					{#if notificationList.length > 0}
						<div class="max-h-72 space-y-0.5 overflow-y-auto">
							{#each notificationList as item (item.id)}
								<DropdownMenu.Item
									class={cn(
										'flex cursor-pointer items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors outline-none data-highlighted:bg-surface-subtle',
										item.isUnread && 'bg-surface-subtle/40'
									)}
									onSelect={() => markOneRead(item.id)}
								>
									<span
										class={cn(
											'mt-1.5 h-2 w-2 shrink-0 rounded-full',
											item.isUnread ? toneDotClasses[item.tone] : 'bg-border'
										)}
										aria-hidden="true"
									></span>
									<div class="min-w-0 flex-1">
										<div class="flex items-baseline justify-between gap-2">
											<p class="truncate text-xs font-medium text-foreground">{item.title}</p>
											<span
												class="shrink-0 font-mono text-[10px] text-muted-foreground tabular-nums"
											>
												{item.timestamp}
											</span>
										</div>
										<p class="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									</div>
								</DropdownMenu.Item>
							{/each}
						</div>
					{:else}
						<div class="px-3 py-6 text-center text-xs text-muted-foreground">
							You&rsquo;re all caught up.
						</div>
					{/if}
				</DropdownMenu.Content>
			</DropdownMenu.Portal>
		</DropdownMenu.Root>

		<ThemeSwitcher />

		<UserMenu {user} {onOpenCommandPalette} onAction={handleUserAction} />
	</div>
</header>
