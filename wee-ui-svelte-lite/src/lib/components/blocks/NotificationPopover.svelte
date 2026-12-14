<script lang="ts" module>
	export type NotificationTone = 'violet' | 'mint' | 'amber' | 'coral' | 'sky';

	export type NotificationItem = {
		id: string;
		title: string;
		description?: string;
		timestamp: string;
		read?: boolean;
		tone?: NotificationTone;
		href?: string;
	};
</script>

<script lang="ts">
	import { Bell, CheckCheck } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Popover, { type PopoverAlign, type PopoverSide } from '#lib/components/ui/Popover.svelte';
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		items?: NotificationItem[];
		open?: boolean;
		title?: string;
		emptyTitle?: string;
		emptyDescription?: string;
		side?: PopoverSide;
		align?: PopoverAlign;
		showCount?: boolean;
		viewAllHref?: string;
		onViewAll?: () => void;
		onMarkAllRead?: () => void;
		onItemClick?: (item: NotificationItem) => void;
		class?: string;
		triggerClass?: string;
	};

	let {
		items = [],
		open = $bindable(false),
		title = 'Notifications',
		emptyTitle = "You're all caught up",
		emptyDescription = 'No new notifications right now.',
		side = 'bottom',
		align = 'end',
		showCount = true,
		viewAllHref,
		onViewAll,
		onMarkAllRead,
		onItemClick,
		class: className = '',
		triggerClass = ''
	}: Props = $props();

	let locallyReadIds = $state<Record<string, boolean>>({});

	function isItemRead(item: NotificationItem): boolean {
		return Boolean(item.read || locallyReadIds[item.id]);
	}

	const unreadCount = $derived(items.filter((item) => !isItemRead(item)).length);

	const toneDotClasses: Record<NotificationTone, string> = {
		violet: 'bg-primary',
		mint: 'bg-pop-mint',
		amber: 'bg-pop-amber',
		coral: 'bg-pop-coral',
		sky: 'bg-pop-sky'
	};

	function handleMarkAllRead() {
		if (unreadCount === 0) return;
		const next: Record<string, boolean> = { ...locallyReadIds };
		for (const item of items) {
			next[item.id] = true;
		}
		locallyReadIds = next;
		onMarkAllRead?.();
	}

	function handleItemClick(item: NotificationItem) {
		locallyReadIds = { ...locallyReadIds, [item.id]: true };
		onItemClick?.(item);
		if (item.href) {
			open = false;
		}
	}
</script>

<Popover
	bind:open
	{side}
	{align}
	label={title}
	class={cn('w-80 overflow-hidden p-0 sm:w-96', className)}
>
	{#snippet trigger({ props })}
		<button
			type="button"
			{...props}
			aria-label={unreadCount > 0 ? `${title} (${unreadCount} unread)` : title}
			class={cn(
				'relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground',
				'transition-all duration-150 hover:bg-surface-subtle active:scale-[0.98]',
				'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
				triggerClass
			)}
		>
			<Bell class="h-4 w-4 text-muted-foreground" aria-hidden="true" />
			{#if unreadCount > 0}
				{#if showCount}
					<span
						class="absolute -top-1.5 -right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full border border-surface bg-pop-coral px-1 font-mono text-[10px] leading-none font-semibold text-white tabular-nums"
						aria-hidden="true"
					>
						{unreadCount > 9 ? '9+' : unreadCount}
					</span>
				{:else}
					<span
						class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-pop-coral ring-2 ring-surface"
						aria-hidden="true"
					></span>
				{/if}
			{/if}
		</button>
	{/snippet}

	<div class="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
		<div class="flex items-center gap-2">
			<h3 class="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
			{#if unreadCount > 0}
				<Badge variant="violet" class="px-1.5 py-0 font-mono text-[11px] tabular-nums">
					{unreadCount}
				</Badge>
			{/if}
		</div>

		<button
			type="button"
			onclick={handleMarkAllRead}
			disabled={unreadCount === 0}
			class={cn(
				'inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground',
				'transition-all duration-150 hover:bg-surface-subtle hover:text-foreground active:scale-[0.98]',
				'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
				'disabled:pointer-events-none disabled:opacity-40'
			)}
		>
			<CheckCheck class="h-3.5 w-3.5" aria-hidden="true" />
			<span>Mark all as read</span>
		</button>
	</div>

	{#if items.length === 0}
		<div class="flex flex-col items-center justify-center px-6 py-10 text-center">
			<div
				class="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-subtle text-muted-foreground"
				aria-hidden="true"
			>
				<Bell class="h-4 w-4" />
			</div>
			<p class="text-sm font-medium text-foreground">{emptyTitle}</p>
			<p class="mt-1 text-xs text-muted-foreground">{emptyDescription}</p>
		</div>
	{:else}
		<ScrollArea class="max-h-80">
			<ul class="divide-y divide-border/70">
				{#each items as item (item.id)}
					{@const read = isItemRead(item)}
					{@const dotClass = item.tone ? toneDotClasses[item.tone] : 'bg-primary'}
					<li>
						{#if item.href}
							<a
								href={item.href}
								onclick={() => handleItemClick(item)}
								class={cn(
									'flex items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-surface-subtle/80 focus-visible:bg-surface-subtle focus-visible:outline-none',
									!read && 'bg-primary/[0.03]'
								)}
							>
								<span
									class={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', read ? 'bg-border' : dotClass)}
									aria-hidden="true"
								></span>

								<div class="min-w-0 flex-1">
									<div class="flex items-start justify-between gap-2">
										<p
											class={cn(
												'text-xs leading-snug text-foreground',
												read ? 'font-medium' : 'font-semibold'
											)}
										>
											{item.title}
										</p>
										{#if !read}
											<span
												class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
												aria-label="Unread"
											></span>
										{/if}
									</div>
									{#if item.description}
										<p class="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									{/if}
									<p class="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
										{item.timestamp}
									</p>
								</div>
							</a>
						{:else}
							<button
								type="button"
								onclick={() => handleItemClick(item)}
								class={cn(
									'flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors duration-150 hover:bg-surface-subtle/80 focus-visible:bg-surface-subtle focus-visible:outline-none active:scale-[0.99]',
									!read && 'bg-primary/[0.03]'
								)}
							>
								<span
									class={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', read ? 'bg-border' : dotClass)}
									aria-hidden="true"
								></span>

								<div class="min-w-0 flex-1">
									<div class="flex items-start justify-between gap-2">
										<p
											class={cn(
												'text-xs leading-snug text-foreground',
												read ? 'font-medium' : 'font-semibold'
											)}
										>
											{item.title}
										</p>
										{#if !read}
											<span
												class="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
												aria-label="Unread"
											></span>
										{/if}
									</div>
									{#if item.description}
										<p class="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
											{item.description}
										</p>
									{/if}
									<p class="mt-1 font-mono text-[11px] text-muted-foreground tabular-nums">
										{item.timestamp}
									</p>
								</div>
							</button>
						{/if}
					</li>
				{/each}
			</ul>
		</ScrollArea>
	{/if}

	{#if viewAllHref || onViewAll}
		<div class="border-t border-border bg-surface-subtle/40 px-4 py-2.5 text-center">
			<a
				href={viewAllHref ?? '#'}
				onclick={(e) => {
					if (!viewAllHref || viewAllHref === '#' || onViewAll) {
						e.preventDefault();
						onViewAll?.();
					}
					open = false;
				}}
				class="text-xs font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
			>
				View all notifications
			</a>
		</div>
	{/if}
</Popover>
