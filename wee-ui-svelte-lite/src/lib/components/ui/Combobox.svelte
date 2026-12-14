<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type ComboboxIcon =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type ComboboxType = 'single' | 'multiple';

	export type ComboboxItem = {
		value: string;
		label: string;
		description?: string;
		icon?: ComboboxIcon;
		avatar?: string;
		disabled?: boolean;
	};

	export type ComboboxGroup = {
		label: string;
		items: ComboboxItem[];
	};
</script>

<script lang="ts" generics="T extends ComboboxType = 'single'">
	import { untrack } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { Combobox as BitsCombobox } from 'bits-ui';
	import { Check, ChevronDown, Plus, X } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import Spinner from '#lib/components/ui/Spinner.svelte';
	import { cn } from '#lib/utils/cn.js';

	type ValueFor<M extends ComboboxType> = M extends 'multiple' ? string[] : string;

	type Props = {
		type?: T;
		value?: ValueFor<T>;
		searchValue?: string;
		open?: boolean;
		items?: ComboboxItem[];
		groups?: ComboboxGroup[];
		placeholder?: string;
		searchPlaceholder?: string;
		emptyText?: string;
		loading?: boolean;
		filterable?: boolean;
		creatable?: boolean;
		onCreate?: (query: string) => ComboboxItem | string | void;
		clearable?: boolean;
		maxTagCount?: number;
		label?: string;
		hint?: string;
		error?: string;
		disabled?: boolean;
		name?: string;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean;
		onSearchChange?: (query: string) => void;
		onValueChange?: (value: ValueFor<T>) => void;
		class?: string;
	};

	let {
		type = 'single' as T,
		value = $bindable(),
		searchValue = $bindable(''),
		open = $bindable(false),
		items,
		groups,
		placeholder = 'Select an option...',
		searchPlaceholder = 'Search...',
		emptyText = 'No results found.',
		loading = false,
		filterable = true,
		creatable = false,
		onCreate,
		clearable = false,
		maxTagCount,
		label,
		hint,
		error,
		disabled = false,
		name,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		'aria-invalid': ariaInvalid,
		onSearchChange,
		onValueChange,
		class: className = ''
	}: Props = $props();

	const CREATE_OPTION_VALUE = '__wee_combobox_create__';

	const uid = $props.id();
	const comboboxId = $derived(id ?? uid);

	let anchorEl = $state<HTMLDivElement | null>(null);
	let isFiltering = $state(false);
	let createdItems = $state<ComboboxItem[]>([]);
	const cachedItemsByValue = new SvelteMap<string, ComboboxItem>();

	const baseItems = $derived<ComboboxItem[]>([
		...(items ?? []),
		...(groups?.flatMap((group) => group.items) ?? [])
	]);

	const ungroupedCreatedItems = $derived(
		createdItems.filter((created) => !baseItems.some((item) => item.value === created.value))
	);

	const allItems = $derived<ComboboxItem[]>([...baseItems, ...ungroupedCreatedItems]);

	function getSingleValue(): string {
		return typeof value === 'string' ? value : '';
	}

	function setSingleValue(next: string) {
		if (next === CREATE_OPTION_VALUE) {
			createAndSelect(trimmedSearchQuery);
			return;
		}
		value = next as ValueFor<T>;
	}

	function getMultipleValue(): string[] {
		return Array.isArray(value) ? value : [];
	}

	function setMultipleValue(next: string[]) {
		if (next.includes(CREATE_OPTION_VALUE)) {
			createAndSelect(trimmedSearchQuery);
			return;
		}
		value = next as ValueFor<T>;
	}

	$effect(() => {
		const current = allItems;
		const activeValues =
			type === 'multiple' ? getMultipleValue() : [getSingleValue()].filter(Boolean);

		untrack(() => {
			for (const item of current) {
				cachedItemsByValue.set(item.value, item);
			}
			for (const key of Array.from(cachedItemsByValue.keys())) {
				if (!activeValues.includes(key) && !current.some((item) => item.value === key)) {
					cachedItemsByValue.delete(key);
				}
			}
		});
	});

	let prevOpen = false;
	$effect(() => {
		if (prevOpen && !open) {
			isFiltering = false;
			if (searchValue !== '') {
				searchValue = '';
				onSearchChange?.('');
			}
		}
		prevOpen = open;
	});

	$effect(() => {
		if (open && type === 'single' && searchValue !== '' && !isFiltering) {
			isFiltering = true;
		}
	});

	function resolveItem(itemValue: string): ComboboxItem | undefined {
		return allItems.find((item) => item.value === itemValue) ?? cachedItemsByValue.get(itemValue);
	}

	const trimmedSearchQuery = $derived(searchValue.trim());

	const exactMatchExists = $derived.by(() => {
		if (!trimmedSearchQuery) return false;
		const normalized = trimmedSearchQuery.toLowerCase();
		return allItems.some(
			(item) => item.label.toLowerCase() === normalized || item.value.toLowerCase() === normalized
		);
	});

	const showCreateOption = $derived(
		creatable && !loading && trimmedSearchQuery.length > 0 && !exactMatchExists
	);

	const rootItems = $derived.by(() => {
		const combined: ComboboxItem[] = [...allItems];
		const activeValues =
			type === 'multiple' ? getMultipleValue() : [getSingleValue()].filter(Boolean);

		for (const activeValue of activeValues) {
			if (!combined.some((item) => item.value === activeValue)) {
				const cached = cachedItemsByValue.get(activeValue);
				if (cached) {
					combined.push(cached);
				}
			}
		}

		if (showCreateOption) {
			combined.push({
				value: CREATE_OPTION_VALUE,
				label: trimmedSearchQuery
			});
		}

		return combined.map(({ value: itemValue, label: itemLabel, disabled: itemDisabled }) => ({
			value: itemValue,
			label: itemLabel,
			disabled: itemDisabled
		}));
	});

	const selectedItem = $derived.by(() => {
		if (type === 'multiple') return undefined;
		const current = getSingleValue();
		return current ? resolveItem(current) : undefined;
	});

	const selectedItems = $derived.by(() => {
		if (type !== 'multiple') return [];
		return getMultipleValue().map(
			(itemValue) => resolveItem(itemValue) ?? { value: itemValue, label: itemValue }
		);
	});

	const visibleSelectedItems = $derived.by(() => {
		if (type !== 'multiple') return [];
		if (maxTagCount === undefined || maxTagCount < 0 || selectedItems.length <= maxTagCount) {
			return selectedItems;
		}
		return selectedItems.slice(0, maxTagCount);
	});

	const hiddenSelectedCount = $derived.by(() => {
		if (type !== 'multiple') return 0;
		if (maxTagCount === undefined || maxTagCount < 0 || selectedItems.length <= maxTagCount) {
			return 0;
		}
		return selectedItems.length - maxTagCount;
	});

	const hasSelection = $derived(
		type === 'multiple' ? getMultipleValue().length > 0 : getSingleValue() !== ''
	);

	const inputDisplayValue = $derived.by(() => {
		if (type === 'multiple') {
			return searchValue;
		}
		if (isFiltering) {
			return searchValue;
		}
		return selectedItem?.label ?? '';
	});

	const activeFilterQuery = $derived.by(() => {
		if (!filterable) return '';
		if (type === 'multiple') return searchValue.trim().toLowerCase();
		return isFiltering ? searchValue.trim().toLowerCase() : '';
	});

	const visibleItems = $derived.by(() => {
		const list = [...(items ?? []), ...ungroupedCreatedItems];
		if (!activeFilterQuery) return list;
		return list.filter((item) => item.label.toLowerCase().includes(activeFilterQuery));
	});

	const visibleGroups = $derived.by(() => {
		const groupList = groups ?? [];
		if (!activeFilterQuery) return groupList.filter((group) => group.items.length > 0);
		return groupList
			.map((group) => ({
				label: group.label,
				items: group.items.filter((item) => item.label.toLowerCase().includes(activeFilterQuery))
			}))
			.filter((group) => group.items.length > 0);
	});

	const hasVisibleItems = $derived(visibleItems.length > 0 || visibleGroups.length > 0);

	const activePlaceholder = $derived.by(() => {
		if (type === 'multiple') {
			return selectedItems.length > 0 ? searchPlaceholder : placeholder;
		}
		return open && isFiltering ? searchPlaceholder : placeholder;
	});

	const isInvalid = $derived(Boolean(error || ariaInvalid));
	const messageId = $derived(
		error ? `${comboboxId}-error` : hint ? `${comboboxId}-hint` : undefined
	);
	const describedBy = $derived([ariaDescribedby, messageId].filter(Boolean).join(' ') || undefined);

	function createAndSelect(query: string) {
		const trimmed = query.trim();
		if (!trimmed || disabled) return;

		const result = onCreate?.(trimmed);
		let newItem: ComboboxItem;

		if (result && typeof result === 'object') {
			newItem = result;
		} else if (typeof result === 'string' && result.trim() !== '') {
			newItem = { value: result, label: trimmed };
		} else {
			newItem = { value: trimmed, label: trimmed };
		}

		if (!allItems.some((item) => item.value === newItem.value)) {
			createdItems = [...createdItems, newItem];
		}
		cachedItemsByValue.set(newItem.value, newItem);

		if (type === 'multiple') {
			const current = getMultipleValue();
			const next = current.includes(newItem.value) ? current : [...current, newItem.value];
			value = next as ValueFor<T>;
			searchValue = '';
			onSearchChange?.('');
			onValueChange?.(next as ValueFor<T>);
		} else {
			value = newItem.value as ValueFor<T>;
			isFiltering = false;
			searchValue = '';
			onSearchChange?.('');
			open = false;
			onValueChange?.(newItem.value as ValueFor<T>);
		}
	}

	function handleSingleValueChange(next: string) {
		if (next === CREATE_OPTION_VALUE) return;
		isFiltering = false;
		if (searchValue !== '') {
			searchValue = '';
			onSearchChange?.('');
		}
		onValueChange?.(next as ValueFor<T>);
	}

	function handleMultipleValueChange(next: string[]) {
		if (next.includes(CREATE_OPTION_VALUE)) return;
		if (searchValue !== '') {
			searchValue = '';
			onSearchChange?.('');
		}
		onValueChange?.(next as ValueFor<T>);
	}

	function handleClear() {
		if (disabled) return;
		if (type === 'multiple') {
			value = [] as unknown as ValueFor<T>;
			onValueChange?.([] as unknown as ValueFor<T>);
		} else {
			value = '' as ValueFor<T>;
			isFiltering = false;
			onValueChange?.('' as ValueFor<T>);
		}
		if (searchValue !== '') {
			searchValue = '';
			onSearchChange?.('');
		}
	}

	function removeMultipleValue(itemValue: string) {
		if (disabled || type !== 'multiple') return;
		const next = getMultipleValue().filter((entry) => entry !== itemValue);
		setMultipleValue(next);
		onValueChange?.(next as ValueFor<T>);
	}

	function handleInput(e: Event & { currentTarget: HTMLInputElement }) {
		const next = e.currentTarget.value;
		isFiltering = true;
		searchValue = next;
		onSearchChange?.(next);
		if (!open && !disabled) {
			open = true;
		}
	}

	function handleInputKeydown(e: KeyboardEvent) {
		if (disabled) return;
		if (e.key === 'Backspace' && type === 'multiple' && searchValue === '') {
			const currentValues = getMultipleValue();
			if (currentValues.length > 0) {
				e.preventDefault();
				const next = currentValues.slice(0, -1);
				setMultipleValue(next);
				onValueChange?.(next as ValueFor<T>);
				return;
			}
			if (!open) {
				e.preventDefault();
			}
			return;
		}
		if (e.key === 'Backspace' && type === 'single' && !open && inputDisplayValue === '') {
			e.preventDefault();
		}
	}

	function handleInputClick() {
		if (disabled) return;
		if (!open) {
			open = true;
		}
	}

	function handleInteractOutside(e: PointerEvent) {
		if (anchorEl && e.target instanceof Node && anchorEl.contains(e.target)) {
			e.preventDefault();
		}
	}
</script>

{#snippet optionItem(item: ComboboxItem)}
	<BitsCombobox.Item
		value={item.value}
		label={item.label}
		disabled={item.disabled}
		class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm text-foreground transition-colors outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-surface-subtle"
	>
		{#snippet children({ selected })}
			<div class="flex min-w-0 flex-1 items-start gap-2">
				{#if item.avatar}
					<img
						src={item.avatar}
						alt=""
						class={cn('h-5 w-5 shrink-0 rounded-full object-cover', item.description && 'mt-0.5')}
					/>
				{:else if item.icon}
					{@const Icon = item.icon}
					<Icon
						class={cn(
							'mt-0.5 h-4 w-4 shrink-0',
							selected ? 'text-primary' : 'text-muted-foreground'
						)}
					/>
				{/if}
				<div class="min-w-0 flex-1">
					<div class={cn('truncate leading-5', selected ? 'font-medium' : 'font-normal')}>
						{item.label}
					</div>
					{#if item.description}
						<div class="truncate text-xs text-muted-foreground">
							{item.description}
						</div>
					{/if}
				</div>
			</div>
			{#if selected}
				<Check class="h-4 w-4 shrink-0 text-primary" />
			{:else}
				<span class="h-4 w-4 shrink-0" aria-hidden="true"></span>
			{/if}
		{/snippet}
	</BitsCombobox.Item>
{/snippet}

{#snippet createOptionItem(query: string)}
	<BitsCombobox.Item
		value={CREATE_OPTION_VALUE}
		label={query}
		class="flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-foreground transition-colors outline-none select-none data-highlighted:bg-surface-subtle"
	>
		<Plus class="h-4 w-4 shrink-0 text-primary" />
		<span class="truncate">
			Create <span class="font-medium">"{query}"</span>
		</span>
	</BitsCombobox.Item>
{/snippet}

{#snippet comboboxBody()}
	<div
		bind:this={anchorEl}
		class={cn(
			'flex min-h-9 w-full items-center gap-2 rounded-lg border bg-surface px-3 py-1 text-sm text-foreground transition-all',
			isInvalid
				? cn(
						'border-pop-coral focus-within:border-pop-coral focus-within:ring-2 focus-within:ring-pop-coral/25',
						open && 'ring-2 ring-pop-coral/25'
					)
				: cn(
						'border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25',
						open && 'border-primary ring-2 ring-primary/25'
					),
			disabled && 'cursor-not-allowed opacity-50'
		)}
	>
		{#if type === 'multiple'}
			<div class="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
				{#each visibleSelectedItems as item (item.value)}
					<span
						class="inline-flex max-w-full items-center gap-1 rounded-md border border-border bg-surface-subtle px-2 py-0.5 text-xs leading-5 font-medium text-foreground"
					>
						{#if item.avatar}
							<img
								src={item.avatar}
								alt=""
								class="h-3.5 w-3.5 shrink-0 rounded-full object-cover"
							/>
						{:else if item.icon}
							{@const ChipIcon = item.icon}
							<ChipIcon class="h-3 w-3 shrink-0 text-muted-foreground" />
						{/if}
						<span class="truncate">{item.label}</span>
						<button
							type="button"
							{disabled}
							aria-label={`Remove ${item.label}`}
							onpointerdown={(e) => {
								e.preventDefault();
								e.stopPropagation();
							}}
							onclick={(e) => {
								e.stopPropagation();
								removeMultipleValue(item.value);
							}}
							class="inline-flex h-3.5 w-3.5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-all duration-150 hover:bg-border/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none"
						>
							<X class="h-3 w-3" />
						</button>
					</span>
				{/each}
				{#if hiddenSelectedCount > 0}
					<span
						class="inline-flex items-center rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-xs leading-5 font-medium text-muted-foreground tabular-nums"
					>
						+{hiddenSelectedCount} more
					</span>
				{/if}
				<BitsCombobox.Input
					id={comboboxId}
					clearOnDeselect
					placeholder={activePlaceholder}
					aria-label={ariaLabel}
					aria-invalid={isInvalid ? true : undefined}
					aria-describedby={describedBy}
					oninput={handleInput}
					onkeydown={handleInputKeydown}
					onclick={handleInputClick}
				>
					{#snippet child({ props })}
						<input
							{...props}
							value={inputDisplayValue}
							autocomplete="off"
							class="h-6.5 min-w-20 flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:cursor-not-allowed"
						/>
					{/snippet}
				</BitsCombobox.Input>
			</div>
		{:else}
			<div class="flex min-w-0 flex-1 items-center gap-2">
				{#if !isFiltering && selectedItem?.avatar}
					<img
						src={selectedItem.avatar}
						alt=""
						class="h-4 w-4 shrink-0 rounded-full object-cover"
					/>
				{:else if !isFiltering && selectedItem?.icon}
					{@const SelectedIcon = selectedItem.icon}
					<SelectedIcon class="h-4 w-4 shrink-0 text-muted-foreground" />
				{/if}
				<BitsCombobox.Input
					id={comboboxId}
					clearOnDeselect
					placeholder={activePlaceholder}
					aria-label={ariaLabel}
					aria-invalid={isInvalid ? true : undefined}
					aria-describedby={describedBy}
					oninput={handleInput}
					onkeydown={handleInputKeydown}
					onclick={handleInputClick}
				>
					{#snippet child({ props })}
						<input
							{...props}
							value={inputDisplayValue}
							autocomplete="off"
							class="h-6.5 w-full min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:cursor-not-allowed"
						/>
					{/snippet}
				</BitsCombobox.Input>
			</div>
		{/if}

		{#if clearable && hasSelection && !disabled}
			<button
				type="button"
				aria-label={type === 'multiple' ? 'Clear all selections' : 'Clear selection'}
				onpointerdown={(e) => {
					e.preventDefault();
					e.stopPropagation();
				}}
				onclick={(e) => {
					e.stopPropagation();
					handleClear();
				}}
				class="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95]"
			>
				<X class="h-3.5 w-3.5" />
			</button>
		{/if}

		<BitsCombobox.Trigger
			tabindex={-1}
			aria-label={open ? 'Close options' : 'Open options'}
			class="group -mr-1 inline-flex h-6.5 w-6.5 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:text-foreground focus-visible:outline-none active:scale-[0.95] disabled:cursor-not-allowed"
		>
			<ChevronDown
				class="h-4 w-4 shrink-0 transition-transform duration-150 group-data-[state=open]:rotate-180"
			/>
		</BitsCombobox.Trigger>
	</div>

	<BitsCombobox.Portal>
		<BitsCombobox.Content
			forceMount
			sideOffset={6}
			align="start"
			customAnchor={anchorEl}
			onInteractOutside={handleInteractOutside}
		>
			{#snippet child({ wrapperProps, props, open: isOpen })}
				{#if isOpen}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:fly={{ y: -4, duration: 150 }}
							class="z-50 min-w-(--bits-combobox-anchor-width) rounded-xl border border-border bg-surface p-1 text-foreground shadow-lg"
						>
							<BitsCombobox.Viewport class="max-h-64 space-y-0.5">
								{#if loading}
									<div class="flex items-center justify-center px-2.5 py-4 text-muted-foreground">
										<Spinner size="sm" label="Searching..." showLabel />
									</div>
								{:else if hasVisibleItems || showCreateOption}
									{#if visibleItems.length > 0}
										{#each visibleItems as item (item.value)}
											{@render optionItem(item)}
										{/each}
									{/if}
									{#if visibleGroups.length > 0}
										{#each visibleGroups as group, groupIndex (group.label)}
											{#if groupIndex > 0 || visibleItems.length > 0}
												<div class="my-1 h-px bg-border" role="separator"></div>
											{/if}
											<BitsCombobox.Group>
												<BitsCombobox.GroupHeading
													class="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
												>
													{group.label}
												</BitsCombobox.GroupHeading>
												{#each group.items as item (item.value)}
													{@render optionItem(item)}
												{/each}
											</BitsCombobox.Group>
										{/each}
									{/if}
									{#if showCreateOption}
										{#if hasVisibleItems}
											<div class="my-1 h-px bg-border" role="separator"></div>
										{/if}
										{@render createOptionItem(trimmedSearchQuery)}
									{/if}
								{:else}
									<p class="px-2.5 py-4 text-center text-xs text-muted-foreground">{emptyText}</p>
								{/if}
							</BitsCombobox.Viewport>
						</div>
					</div>
				{/if}
			{/snippet}
		</BitsCombobox.Content>
	</BitsCombobox.Portal>
{/snippet}

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={comboboxId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}

	{#if type === 'multiple'}
		<BitsCombobox.Root
			type="multiple"
			bind:value={getMultipleValue, setMultipleValue}
			bind:open
			items={rootItems}
			inputValue={inputDisplayValue}
			{disabled}
			{name}
			onValueChange={handleMultipleValueChange}
		>
			{@render comboboxBody()}
		</BitsCombobox.Root>
	{:else}
		<BitsCombobox.Root
			type="single"
			bind:value={getSingleValue, setSingleValue}
			bind:open
			items={rootItems}
			inputValue={inputDisplayValue}
			{disabled}
			{name}
			onValueChange={handleSingleValueChange}
		>
			{@render comboboxBody()}
		</BitsCombobox.Root>
	{/if}

	{#if error}
		<p id={`${comboboxId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${comboboxId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
