<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type CommandIconComponent =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type CommandEntry = {
		id: string;
		label: string;
		description?: string;
		group?: string;
		shortcut?: string | string[];
		badge?: string;
		keywords?: string[];
		disabled?: boolean;
		icon?: CommandIconComponent;
		value?: string;
		onSelect?: () => void;
	};
</script>

<script lang="ts">
	import { tick, type Snippet } from 'svelte';
	import { Command, Dialog, type CommandState } from 'bits-ui';
	import { CornerDownLeft, Search, Sparkles } from 'lucide-svelte';
	import { fade, scale } from 'svelte/transition';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		dialog?: boolean;
		open?: boolean;
		shortcut?: boolean;
		title?: string;
		items?: CommandEntry[];
		value?: string;
		search?: string;
		placeholder?: string;
		emptyText?: string;
		showFooter?: boolean;
		onSelect?: (item: CommandEntry) => void;
		empty?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		dialog = false,
		open = $bindable(false),
		shortcut = false,
		title = 'Command Palette',
		items,
		value = $bindable(''),
		search = $bindable(''),
		placeholder = 'Type a command or search...',
		emptyText = 'No results found.',
		showFooter = true,
		onSelect,
		empty,
		children,
		class: className = ''
	}: Props = $props();

	let inputEl = $state<HTMLInputElement | null>(null);
	let filteredCount = $state<number | null>(null);

	type CommandSection = {
		group: string;
		items: CommandEntry[];
	};

	const groupedSections = $derived.by<CommandSection[]>(() => {
		if (!items || items.length === 0) return [];
		const sections: CommandSection[] = [];
		for (const item of items) {
			const groupName = item.group ?? 'Commands';
			const existing = sections.find((section) => section.group === groupName);
			if (existing) {
				existing.items.push(item);
			} else {
				sections.push({ group: groupName, items: [item] });
			}
		}
		return sections;
	});

	const hasAnyIcon = $derived(items?.some((item) => Boolean(item.icon)) ?? false);
	const isEmptyList = $derived(items !== undefined && items.length === 0 && !children);
	const displayCount = $derived(filteredCount ?? items?.length ?? 0);

	function toShortcutKeys(raw?: string | string[]): string[] {
		if (!raw) return [];
		return Array.isArray(raw) ? raw.filter(Boolean) : [raw];
	}

	function getItemValue(item: CommandEntry): string {
		if (item.value) return item.value;
		if (items && items.filter((other) => !other.value && other.label === item.label).length > 1) {
			return `${item.label}::${item.id}`;
		}
		return item.label || item.id;
	}

	function itemKeywords(item: CommandEntry, resolvedValue: string): string[] {
		const keywords: string[] = [];
		if (resolvedValue !== item.label && item.label) {
			keywords.push(item.label);
		}
		if (item.description) keywords.push(item.description);
		if (item.group) keywords.push(item.group);
		if (item.keywords) {
			for (const keyword of item.keywords) {
				if (keyword) keywords.push(keyword);
			}
		}
		return keywords;
	}

	function handleStateChange(state: Readonly<CommandState>) {
		filteredCount = state.filtered.count;
	}

	function handleItemSelect(item: CommandEntry) {
		if (item.disabled) return;
		item.onSelect?.();
		onSelect?.(item);
		if (dialog) {
			open = false;
		}
	}

	function handleGlobalKeydown(e: KeyboardEvent) {
		if (!dialog || !shortcut) return;
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			open = !open;
		}
	}

	function handleOpenAutoFocus(e: Event) {
		e.preventDefault();
		if (inputEl) {
			inputEl.focus();
		} else {
			void tick().then(() => inputEl?.focus());
		}
	}

	function handleOpenChangeComplete(isOpen: boolean) {
		if (!isOpen) {
			search = '';
			value = '';
			filteredCount = null;
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

{#snippet shortcutChips(shortcutKeys: string[])}
	{#if shortcutKeys.length > 0}
		<span class="ml-auto flex shrink-0 items-center gap-0.5">
			{#each shortcutKeys as key, k (`${k}-${key}`)}
				<Kbd size="sm">{key}</Kbd>
			{/each}
		</span>
	{/if}
{/snippet}

{#snippet commandRoot()}
	<Command.Root
		bind:value
		label={title}
		loop
		onStateChange={handleStateChange}
		class={cn(
			'flex flex-col overflow-hidden bg-surface text-foreground',
			!dialog && 'w-full max-w-lg rounded-xl border border-border shadow-sm',
			!dialog && className
		)}
	>
		<div class="flex items-center gap-2.5 border-b border-border px-3.5 py-3">
			<Search class="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
			<Command.Input
				bind:ref={inputEl}
				bind:value={search}
				{placeholder}
				class="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
			/>
			{#if dialog}
				<Kbd size="sm" class="hidden shrink-0 sm:inline-flex">ESC</Kbd>
			{/if}
		</div>

		<Command.List
			aria-label="Command suggestions"
			class="max-h-[340px] overflow-x-hidden overflow-y-auto"
		>
			<Command.Viewport
				class="p-2 [&_[data-command-group]:not([hidden])+[data-command-group]:not([hidden])]:mt-2"
			>
				{#if children}
					{@render children()}
				{:else}
					{#each groupedSections as section, sectionIndex (section.group)}
						{#if sectionIndex > 0}
							<Command.Separator class="my-1.5 h-px bg-border" />
						{/if}
						<Command.Group value={`group:${section.group}`}>
							<Command.GroupHeading
								class="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase select-none"
							>
								{section.group}
							</Command.GroupHeading>
							<Command.GroupItems class="space-y-0.5">
								{#each section.items as item (item.id)}
									{@const itemValue = getItemValue(item)}
									{@const keys = toShortcutKeys(item.shortcut)}
									<Command.Item
										value={itemValue}
										keywords={itemKeywords(item, itemValue)}
										disabled={item.disabled}
										onSelect={() => handleItemSelect(item)}
										class={cn(
											'group flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-all duration-150 outline-none select-none',
											item.disabled
												? 'cursor-not-allowed opacity-50'
												: 'cursor-pointer hover:bg-surface-subtle/70 active:scale-[0.98]',
											'data-selected:bg-primary/10 data-selected:text-foreground'
										)}
									>
										{#if item.icon || hasAnyIcon}
											{@const Icon = item.icon ?? Sparkles}
											<span
												class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-muted-foreground transition-colors group-data-selected:border-primary/30 group-data-selected:bg-primary/15 group-data-selected:text-primary"
											>
												<Icon class="h-3.5 w-3.5" />
											</span>
										{/if}

										<div class="min-w-0 flex-1">
											<div class="flex items-center gap-2">
												<span class="truncate text-sm font-medium">{item.label}</span>
												{#if item.badge}
													<Badge
														variant="violet"
														class="shrink-0 px-1.5 py-0 text-[10px] leading-4"
													>
														{item.badge}
													</Badge>
												{/if}
											</div>
											{#if item.description}
												<p class="truncate text-xs text-muted-foreground">
													{item.description}
												</p>
											{/if}
										</div>

										{#if keys.length > 0}
											{@render shortcutChips(keys)}
										{:else}
											<CornerDownLeft
												class="hidden h-3.5 w-3.5 shrink-0 text-primary group-data-selected:block"
												aria-hidden="true"
											/>
										{/if}
									</Command.Item>
								{/each}
							</Command.GroupItems>
						</Command.Group>
					{/each}
				{/if}

				<Command.Empty forceMount={isEmptyList}>
					{#if empty}
						{@render empty()}
					{:else}
						<div class="flex flex-col items-center justify-center px-4 py-10 text-center">
							<div
								class="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-muted-foreground"
								aria-hidden="true"
							>
								<Search class="h-4 w-4" />
							</div>
							<p class="text-sm font-medium text-foreground">{emptyText}</p>
							{#if search.trim()}
								<p class="mt-0.5 text-xs text-muted-foreground">
									No results match &ldquo;{search.trim()}&rdquo;. Try another keyword.
								</p>
							{/if}
						</div>
					{/if}
				</Command.Empty>
			</Command.Viewport>
		</Command.List>

		{#if showFooter}
			<div
				class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-subtle/50 px-3.5 py-2 text-[11px] text-muted-foreground"
			>
				<div class="flex items-center gap-3">
					<span class="inline-flex items-center gap-1">
						<Kbd size="sm">↑↓</Kbd>
						<span>Navigate</span>
					</span>
					<span class="inline-flex items-center gap-1">
						<Kbd size="sm">
							<CornerDownLeft class="h-2.5 w-2.5" />
						</Kbd>
						<span>Select</span>
					</span>
					{#if dialog}
						<span class="inline-flex items-center gap-1">
							<Kbd size="sm">Esc</Kbd>
							<span>Close</span>
						</span>
					{/if}
				</div>

				<span class="font-mono text-[11px] tabular-nums">
					{displayCount}
					{displayCount === 1 ? 'command' : 'commands'}
				</span>
			</div>
		{/if}
	</Command.Root>
{/snippet}

{#if dialog}
	<Dialog.Root bind:open onOpenChangeComplete={handleOpenChangeComplete}>
		<Dialog.Portal>
			<Dialog.Overlay forceMount>
				{#snippet child({ props, open: isOpen })}
					{#if isOpen}
						<div
							{...props}
							transition:fade={{ duration: 150 }}
							class="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]"
						></div>
					{/if}
				{/snippet}
			</Dialog.Overlay>

			<Dialog.Content forceMount onOpenAutoFocus={handleOpenAutoFocus}>
				{#snippet child({ props, open: isOpen })}
					{#if isOpen}
						<div
							{...props}
							transition:scale={{ start: 0.96, duration: 150 }}
							class={cn(
								'fixed top-[16vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-xl outline-none',
								className
							)}
						>
							<Dialog.Title class="sr-only">{title}</Dialog.Title>
							{@render commandRoot()}
						</div>
					{/if}
				{/snippet}
			</Dialog.Content>
		</Dialog.Portal>
	</Dialog.Root>
{:else}
	{@render commandRoot()}
{/if}
