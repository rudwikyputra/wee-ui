<script lang="ts" module>
	export type SidebarComponentGroup = {
		label: string;
		items: { title: string; href: string }[];
	};
</script>

<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import {
		Blocks,
		BookOpen,
		ChevronRight,
		CreditCard,
		LayoutDashboard,
		PanelLeftClose,
		PanelLeftOpen,
		Settings,
		Users,
		X
	} from 'lucide-svelte';
	import { fade, fly, slide } from 'svelte/transition';
	import { navigationSections, type NavIconName } from '#lib/config/navigation.js';
	import Badge from '#lib/components/ui/Badge.svelte';
	import WeeBrand from '#lib/components/layout/WeeBrand.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		collapsed?: boolean;
		mobileOpen?: boolean;
		componentGroups?: SidebarComponentGroup[];
		onToggleCollapse?: () => void;
		onCloseMobile?: () => void;
	};

	let {
		collapsed = false,
		mobileOpen = false,
		componentGroups = [],
		onToggleCollapse,
		onCloseMobile
	}: Props = $props();

	const icons: Record<NavIconName, typeof LayoutDashboard> = {
		'layout-dashboard': LayoutDashboard,
		blocks: Blocks,
		'book-open': BookOpen,
		users: Users,
		'credit-card': CreditCard,
		settings: Settings
	};

	const basePrefix = resolve('').replace(/\/$/, '');

	function resolveHref(href: string): string {
		const clean = href.replace(/^\/+/, '');
		return resolve(clean as '');
	}

	function normalizePathname(pathname: string): string {
		let p = pathname;
		if (basePrefix && p.startsWith(basePrefix)) {
			p = p.slice(basePrefix.length);
		}
		p = p.replace(/\/+$/, '');
		return p === '' ? '/' : p;
	}

	const currentPath = $derived(normalizePathname(page.url.pathname));

	function isActive(href: string) {
		if (href === '/') return currentPath === '/';
		return currentPath.startsWith(href);
	}

	let componentsExpanded = $state(true);
	let openGroups = $state<Record<string, boolean>>({});

	function isGroupOpen(label: string): boolean {
		return openGroups[label] ?? false;
	}

	function toggleGroup(label: string) {
		openGroups = { ...openGroups, [label]: !isGroupOpen(label) };
	}

	$effect(() => {
		if (currentPath.startsWith('/components') || currentPath.startsWith('/docs/components')) {
			componentsExpanded = true;
		}
	});
</script>

{#snippet sidebarContent(isCollapsed: boolean)}
	<div class="flex h-14 items-center justify-between border-b border-border px-3.5">
		<a
			href={resolveHref('/')}
			class={cn(
				'flex items-center overflow-hidden rounded-lg transition-opacity hover:opacity-90',
				isCollapsed && 'mx-auto'
			)}
			aria-label="Wee UI Lite home"
		>
			<WeeBrand edition="lite" iconOnly={isCollapsed} />
		</a>

		{#if !isCollapsed && onCloseMobile}
			<button
				type="button"
				onclick={onCloseMobile}
				class="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-subtle hover:text-foreground lg:hidden"
				aria-label="Close navigation menu"
			>
				<X class="h-4 w-4" />
			</button>
		{/if}
	</div>

	<nav class="flex-1 space-y-6 overflow-y-auto px-2.5 py-4" aria-label="Sidebar navigation">
		{#each navigationSections as section (section.label)}
			<div class="space-y-1">
				{#if !isCollapsed}
					<p
						class="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
					>
						{section.label}
					</p>
				{/if}

				{#each section.items as item (item.href)}
					{@const Icon = icons[item.icon]}
					{@const active = isActive(item.href)}
					{@const isComponentsItem = item.href === '/components'}

					{#if item.disabled}
						<div
							class={cn(
								'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground/60 select-none',
								isCollapsed && 'justify-center px-0'
							)}
							title={isCollapsed ? `${item.title} (${item.badge ?? 'Pro'})` : undefined}
						>
							<Icon class="h-4 w-4 shrink-0" />
							{#if !isCollapsed}
								<span class="flex-1 truncate">{item.title}</span>
								{#if item.badge}
									<Badge variant="amber" class="px-2 py-0 text-[10px]">{item.badge}</Badge>
								{/if}
							{/if}
						</div>
					{:else if isComponentsItem && !isCollapsed && componentGroups.length > 0}
						<div class="space-y-0.5">
							<div
								class={cn(
									'group relative flex items-center rounded-lg transition-all duration-150',
									active
										? 'bg-primary/10 text-primary'
										: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
								)}
							>
								{#if active}
									<span
										class="absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary"
										aria-hidden="true"
									></span>
								{/if}
								<a
									href={resolveHref(item.href)}
									onclick={onCloseMobile}
									class="flex flex-1 items-center gap-2.5 py-2 pr-1 pl-2.5 text-sm font-medium active:scale-[0.98]"
									aria-current={active ? 'page' : undefined}
								>
									<Icon class="h-4 w-4 shrink-0" />
									<span class="flex-1 truncate">{item.title}</span>
								</a>
								<button
									type="button"
									onclick={() => (componentsExpanded = !componentsExpanded)}
									aria-expanded={componentsExpanded}
									aria-label={componentsExpanded
										? 'Collapse components submenu'
										: 'Expand components submenu'}
									class="mr-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground"
								>
									<ChevronRight
										class={cn(
											'h-3.5 w-3.5 transition-transform duration-150',
											componentsExpanded && 'rotate-90'
										)}
										aria-hidden="true"
									/>
								</button>
							</div>

							{#if componentsExpanded}
								<div
									transition:slide={{ duration: 150 }}
									class="ml-3 space-y-0.5 border-l border-border pl-2.5"
								>
									{#each componentGroups as group (group.label)}
										{@const expanded = isGroupOpen(group.label)}
										<div class="space-y-0.5">
											<button
												type="button"
												onclick={() => toggleGroup(group.label)}
												aria-expanded={expanded}
												class="flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground"
											>
												<span class="truncate">{group.label}</span>
												<span class="flex shrink-0 items-center gap-1">
													<span class="font-mono text-[10px] text-muted-foreground/80 tabular-nums">
														{group.items.length}
													</span>
													<ChevronRight
														class={cn(
															'h-3 w-3 transition-transform duration-150',
															expanded && 'rotate-90'
														)}
														aria-hidden="true"
													/>
												</span>
											</button>

											{#if expanded}
												<ul
													transition:slide={{ duration: 140 }}
													class="ml-2 space-y-0.5 border-l border-border/80 pl-2"
												>
													{#each group.items as component (component.href)}
														{@const itemActive = currentPath === component.href}
														<li>
															<a
																href={resolveHref(component.href)}
																onclick={onCloseMobile}
																aria-current={itemActive ? 'page' : undefined}
																class={cn(
																	'flex items-center justify-between rounded-md px-2 py-1 text-xs transition-all duration-150 active:scale-[0.98]',
																	itemActive
																		? 'bg-primary/10 font-medium text-primary'
																		: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
																)}
															>
																<span class="truncate">{component.title}</span>
															</a>
														</li>
													{/each}
												</ul>
											{/if}
										</div>
									{/each}
								</div>
							{/if}
						</div>
					{:else}
						<a
							href={resolveHref(item.href)}
							onclick={onCloseMobile}
							class={cn(
								'group relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium',
								'transition-all duration-150 active:scale-[0.98]',
								isCollapsed && 'justify-center px-0',
								active
									? 'bg-primary/10 text-primary'
									: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
							)}
							title={isCollapsed ? item.title : undefined}
							aria-current={active ? 'page' : undefined}
						>
							{#if active}
								<span
									class="absolute top-1/2 left-0 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary"
									aria-hidden="true"
								></span>
							{/if}
							<Icon class="h-4 w-4 shrink-0" />
							{#if !isCollapsed}
								<span class="flex-1 truncate">{item.title}</span>
							{/if}
						</a>
					{/if}
				{/each}
			</div>
		{/each}
	</nav>

	<div class="border-t border-border p-2.5">
		<button
			type="button"
			onclick={onToggleCollapse}
			class={cn(
				'hidden w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-muted-foreground',
				'transition-all duration-150 hover:bg-surface-subtle hover:text-foreground active:scale-[0.98] lg:flex',
				isCollapsed && 'justify-center px-0'
			)}
			aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
		>
			{#if isCollapsed}
				<PanelLeftOpen class="h-4 w-4 shrink-0" />
			{:else}
				<PanelLeftClose class="h-4 w-4 shrink-0" />
				<span>Collapse</span>
			{/if}
		</button>
	</div>
{/snippet}

<!-- Desktop Sidebar -->
<aside
	class={cn(
		'hidden shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-200 lg:flex',
		collapsed ? 'w-16' : 'w-60'
	)}
>
	{@render sidebarContent(collapsed)}
</aside>

<!-- Mobile Drawer -->
{#if mobileOpen}
	<div class="fixed inset-0 z-40 lg:hidden">
		<button
			type="button"
			aria-label="Close sidebar overlay"
			class="fixed inset-0 bg-black/40 backdrop-blur-[1px]"
			transition:fade={{ duration: 150 }}
			onclick={onCloseMobile}
		></button>
		<aside
			class="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-surface shadow-xl"
			transition:fly={{ x: -260, duration: 200 }}
		>
			{@render sidebarContent(false)}
		</aside>
	</div>
{/if}
