<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type BreadcrumbIcon =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type BreadcrumbMenuItem = {
		label: string;
		href?: string;
		onSelect?: () => void;
	};

	export type BreadcrumbItem = {
		label: string;
		href?: string;
		icon?: BreadcrumbIcon;
		ellipsis?: boolean;
		menuItems?: BreadcrumbMenuItem[];
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu } from 'bits-ui';
	import { fly } from 'svelte/transition';
	import { ChevronDown, ChevronRight, MoreHorizontal } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		items: BreadcrumbItem[];
		/** Custom separator string (like `'/'`) or Snippet. Defaults to a chevron icon. */
		separator?: string | Snippet;
		/** Collapse middle items into an ellipsis dropdown when `items.length > maxItems` (`>= 2`). */
		maxItems?: number;
		'aria-label'?: string;
		class?: string;
	};

	let {
		items,
		separator,
		maxItems,
		'aria-label': ariaLabel = 'Breadcrumb',
		class: className = ''
	}: Props = $props();

	const visibleItems = $derived.by(() => {
		if (maxItems !== undefined && maxItems >= 2 && items.length > maxItems) {
			const head = items[0];
			const tailCount = Math.max(1, maxItems - 2);
			const collapsed = items.slice(1, items.length - tailCount);
			const tail = items.slice(items.length - tailCount);

			return [
				head,
				{
					label: 'More pages',
					ellipsis: true,
					menuItems: collapsed.map((entry) => ({
						label: entry.label,
						href: entry.href
					}))
				} satisfies BreadcrumbItem,
				...tail
			];
		}

		return items;
	});
</script>

{#snippet itemLabel(entry: BreadcrumbItem)}
	{#if entry.icon}
		{@const Icon = entry.icon}
		<span class="inline-flex shrink-0" aria-hidden="true">
			<Icon class="h-3.5 w-3.5" />
		</span>
	{/if}
	<span>{entry.label}</span>
{/snippet}

{#snippet dropdownMenu(menuItems: BreadcrumbMenuItem[])}
	<DropdownMenu.Portal>
		<DropdownMenu.Content forceMount sideOffset={6} align="start">
			{#snippet child({ wrapperProps, props, open })}
				{#if open}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:fly={{ y: -4, duration: 150 }}
							class="z-50 min-w-44 rounded-xl border border-border bg-surface p-1 text-foreground shadow-lg outline-none"
						>
							{#each menuItems as menuItem, menuIndex (`${menuIndex}-${menuItem.label}-${menuItem.href ?? ''}`)}
								{#if menuItem.href}
									<DropdownMenu.Item onSelect={() => menuItem.onSelect?.()}>
										{#snippet child({ props: itemProps })}
											<a
												{...itemProps}
												href={menuItem.href}
												class="flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors outline-none data-highlighted:bg-surface-subtle"
											>
												{menuItem.label}
											</a>
										{/snippet}
									</DropdownMenu.Item>
								{:else}
									<DropdownMenu.Item
										onSelect={() => menuItem.onSelect?.()}
										class="flex cursor-pointer items-center rounded-lg px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors outline-none data-highlighted:bg-surface-subtle"
									>
										{menuItem.label}
									</DropdownMenu.Item>
								{/if}
							{/each}
						</div>
					</div>
				{/if}
			{/snippet}
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
{/snippet}

<nav aria-label={ariaLabel} class={cn('min-w-0', className)}>
	<ol class="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
		{#each visibleItems as item, index (`${index}-${item.label}-${item.ellipsis ? 'ellipsis' : (item.href ?? '')}`)}
			{@const isLast = index === visibleItems.length - 1}
			{#if index > 0}
				<li
					class="inline-flex shrink-0 items-center text-muted-foreground/60 select-none"
					aria-hidden="true"
				>
					{#if typeof separator === 'string'}
						<span class="px-0.5">{separator}</span>
					{:else if separator}
						{@render separator()}
					{:else}
						<ChevronRight class="h-3.5 w-3.5" />
					{/if}
				</li>
			{/if}
			<li class="inline-flex min-w-0 items-center">
				{#if item.ellipsis}
					{#if item.menuItems && item.menuItems.length > 0}
						<DropdownMenu.Root>
							<DropdownMenu.Trigger
								aria-label={item.label || 'Show hidden breadcrumb levels'}
								title={item.label || 'Show hidden breadcrumb levels'}
								class="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98]"
							>
								<MoreHorizontal class="h-3.5 w-3.5" aria-hidden="true" />
							</DropdownMenu.Trigger>
							{@render dropdownMenu(item.menuItems)}
						</DropdownMenu.Root>
					{:else}
						<span
							class="inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground"
							aria-label={item.label || 'Collapsed breadcrumb levels'}
						>
							<MoreHorizontal class="h-3.5 w-3.5" aria-hidden="true" />
						</span>
					{/if}
				{:else if item.menuItems && item.menuItems.length > 0}
					<DropdownMenu.Root>
						<DropdownMenu.Trigger
							aria-current={isLast ? 'page' : undefined}
							class={cn(
								'group inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98] data-[state=open]:bg-surface-subtle data-[state=open]:text-foreground',
								isLast ? 'font-medium text-foreground' : 'text-muted-foreground'
							)}
						>
							{@render itemLabel(item)}
							<ChevronDown
								class="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform duration-150 group-data-[state=open]:rotate-180"
								aria-hidden="true"
							/>
						</DropdownMenu.Trigger>
						{@render dropdownMenu(item.menuItems)}
					</DropdownMenu.Root>
				{:else if isLast}
					<span
						aria-current="page"
						class="inline-flex items-center gap-1.5 font-medium text-foreground"
					>
						{@render itemLabel(item)}
					</span>
				{:else if item.href}
					<a
						href={item.href}
						class="inline-flex items-center gap-1.5 rounded-md text-muted-foreground transition-colors duration-150 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
					>
						{@render itemLabel(item)}
					</a>
				{:else}
					<span class="inline-flex items-center gap-1.5 text-muted-foreground">
						{@render itemLabel(item)}
					</span>
				{/if}
			</li>
		{/each}
	</ol>
</nav>
