<script lang="ts" module>
	export type CommandIcon =
		| 'dashboard'
		| 'users'
		| 'billing'
		| 'settings'
		| 'sun'
		| 'moon'
		| 'plus'
		| 'download'
		| 'sparkles';

	export type CommandItem = {
		id: string;
		label: string;
		description?: string;
		group: string;
		shortcut?: string;
		badge?: string;
		disabled?: boolean;
		icon?: CommandIcon;
	};
</script>

<script lang="ts">
	import { tick } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import {
		CornerDownLeft,
		CreditCard,
		Download,
		LayoutDashboard,
		Moon,
		Plus,
		Search,
		Settings,
		Sparkles,
		Sun,
		Users
	} from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		open?: boolean;
		items: CommandItem[];
		onSelect?: (item: CommandItem) => void;
	};

	let { open = $bindable(false), items, onSelect }: Props = $props();

	let query = $state('');
	let activeIndex = $state(0);
	let inputEl = $state<HTMLInputElement | null>(null);
	let listEl = $state<HTMLDivElement | null>(null);

	const uid = $props.id();
	const listboxId = `${uid}-listbox`;

	const iconMap: Record<CommandIcon, typeof LayoutDashboard> = {
		dashboard: LayoutDashboard,
		users: Users,
		billing: CreditCard,
		settings: Settings,
		sun: Sun,
		moon: Moon,
		plus: Plus,
		download: Download,
		sparkles: Sparkles
	};

	type IndexedEntry = {
		item: CommandItem;
		selectableIndex: number;
	};

	type CommandSection = {
		group: string;
		entries: IndexedEntry[];
	};

	const filteredData = $derived.by(() => {
		const normalized = query.trim().toLowerCase();
		const matching = normalized
			? items.filter((item) => {
					const labelMatch = item.label.toLowerCase().includes(normalized);
					const descMatch = item.description?.toLowerCase().includes(normalized) ?? false;
					const groupMatch = item.group.toLowerCase().includes(normalized);
					return labelMatch || descMatch || groupMatch;
				})
			: items;

		const grouped: { group: string; items: CommandItem[] }[] = [];
		for (const item of matching) {
			const existing = grouped.find((section) => section.group === item.group);
			if (existing) {
				existing.items.push(item);
			} else {
				grouped.push({ group: item.group, items: [item] });
			}
		}

		const selectable: CommandItem[] = [];
		const sections: CommandSection[] = grouped.map((section) => ({
			group: section.group,
			entries: section.items.map((item) => {
				if (item.disabled) {
					return { item, selectableIndex: -1 };
				}
				const selectableIndex = selectable.length;
				selectable.push(item);
				return { item, selectableIndex };
			})
		}));

		return { sections, selectable };
	});

	const clampedActiveIndex = $derived(
		filteredData.selectable.length === 0
			? -1
			: Math.min(Math.max(activeIndex, 0), filteredData.selectable.length - 1)
	);

	const activeItem = $derived(
		clampedActiveIndex >= 0 ? filteredData.selectable[clampedActiveIndex] : undefined
	);

	$effect(() => {
		void open;
		query = '';
		activeIndex = 0;
	});

	function handleGlobalKeydown(e: KeyboardEvent) {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			open = !open;
		}
	}

	function handleOpenAutoFocus(e: Event) {
		e.preventDefault();
		inputEl?.focus();
	}

	function selectItem(item: CommandItem) {
		if (item.disabled) return;
		open = false;
		onSelect?.(item);
	}

	async function scrollActiveIntoView() {
		await tick();
		listEl?.querySelector<HTMLElement>('[data-active="true"]')?.scrollIntoView({
			block: 'nearest'
		});
	}

	function handleInputKeydown(e: KeyboardEvent) {
		const count = filteredData.selectable.length;
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (count === 0) return;
			activeIndex = (clampedActiveIndex + 1) % count;
			void scrollActiveIntoView();
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (count === 0) return;
			activeIndex = (clampedActiveIndex - 1 + count) % count;
			void scrollActiveIntoView();
		} else if (e.key === 'Enter' && activeItem) {
			e.preventDefault();
			selectItem(activeItem);
		}
	}
</script>

<svelte:window onkeydown={handleGlobalKeydown} />

<Dialog.Root bind:open>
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
						class="fixed top-[16vh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-surface text-foreground shadow-xl outline-none"
					>
						<Dialog.Title class="sr-only">Command Palette</Dialog.Title>

						<div class="flex items-center gap-2.5 border-b border-border px-3.5 py-3">
							<Search class="h-4 w-4 shrink-0 text-muted-foreground" />
							<input
								bind:this={inputEl}
								bind:value={query}
								oninput={() => {
									activeIndex = 0;
								}}
								onkeydown={handleInputKeydown}
								type="text"
								role="combobox"
								aria-expanded={open}
								aria-controls={listboxId}
								aria-activedescendant={activeItem ? `${uid}-opt-${activeItem.id}` : undefined}
								aria-autocomplete="list"
								placeholder="Type a command or search..."
								class="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
							/>
							<kbd
								class="hidden shrink-0 rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground sm:inline-block"
							>
								ESC
							</kbd>
						</div>

						<div
							bind:this={listEl}
							id={listboxId}
							role="listbox"
							aria-label="Command suggestions"
							class="max-h-[340px] overflow-y-auto p-2"
						>
							{#if filteredData.sections.length > 0}
								<div class="space-y-3">
									{#each filteredData.sections as section (section.group)}
										<div>
											<p
												class="px-2.5 pb-1 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
											>
												{section.group}
											</p>
											<div class="space-y-0.5">
												{#each section.entries as entry (entry.item.id)}
													{@const item = entry.item}
													{@const isActive =
														!item.disabled && entry.selectableIndex === clampedActiveIndex}
													{@const Icon = item.icon ? iconMap[item.icon] : undefined}
													<button
														id={`${uid}-opt-${item.id}`}
														type="button"
														role="option"
														tabindex={-1}
														aria-selected={isActive}
														aria-disabled={item.disabled || undefined}
														disabled={item.disabled}
														data-active={isActive ? 'true' : undefined}
														onmouseenter={() => {
															if (!item.disabled) activeIndex = entry.selectableIndex;
														}}
														onclick={() => selectItem(item)}
														class={cn(
															'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-all duration-150',
															item.disabled
																? 'cursor-not-allowed opacity-50'
																: 'cursor-pointer active:scale-[0.98]',
															isActive
																? 'bg-primary/10 text-foreground'
																: 'text-foreground hover:bg-surface-subtle/70'
														)}
													>
														<span
															class={cn(
																'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border',
																isActive
																	? 'border-primary/30 bg-primary/15 text-primary'
																	: 'border-border bg-surface-subtle text-muted-foreground'
															)}
														>
															{#if Icon}
																<Icon class="h-3.5 w-3.5" />
															{:else}
																<Sparkles class="h-3.5 w-3.5" />
															{/if}
														</span>

														<div class="min-w-0 flex-1">
															<div class="flex items-center gap-2">
																<span class="truncate text-sm font-medium">{item.label}</span>
																{#if item.badge}
																	<Badge variant="violet" class="px-1.5 py-0 text-[10px]">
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

														{#if item.shortcut}
															<kbd
																class="shrink-0 rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground tabular-nums"
															>
																{item.shortcut}
															</kbd>
														{:else if isActive}
															<CornerDownLeft class="h-3.5 w-3.5 shrink-0 text-primary" />
														{/if}
													</button>
												{/each}
											</div>
										</div>
									{/each}
								</div>
							{:else}
								<div class="flex flex-col items-center justify-center px-4 py-10 text-center">
									<div
										class="mb-2.5 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-subtle text-muted-foreground"
									>
										<Search class="h-4 w-4" />
									</div>
									<p class="text-sm font-medium text-foreground">No commands found</p>
									<p class="mt-0.5 text-xs text-muted-foreground">
										No results match &ldquo;{query.trim()}&rdquo;. Try another keyword.
									</p>
								</div>
							{/if}
						</div>

						<div
							class="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface-subtle/50 px-3.5 py-2 text-[11px] text-muted-foreground"
						>
							<div class="flex items-center gap-3">
								<span class="inline-flex items-center gap-1">
									<kbd
										class="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] tabular-nums"
									>
										↑↓
									</kbd>
									<span>Navigate</span>
								</span>
								<span class="inline-flex items-center gap-1">
									<kbd
										class="inline-flex items-center rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]"
									>
										<CornerDownLeft class="h-2.5 w-2.5" />
									</kbd>
									<span>Select</span>
								</span>
								<span class="inline-flex items-center gap-1">
									<kbd
										class="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px]"
									>
										Esc
									</kbd>
									<span>Close</span>
								</span>
							</div>

							<span class="font-mono text-[11px] tabular-nums">
								{filteredData.selectable.length}
								{filteredData.selectable.length === 1 ? 'command' : 'commands'}
							</span>
						</div>
					</div>
				{/if}
			{/snippet}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
