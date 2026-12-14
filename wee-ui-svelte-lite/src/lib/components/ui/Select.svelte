<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type SelectItem = {
		value: string;
		label: string;
		description?: string;
		icon?: Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;
		disabled?: boolean;
	};

	export type SelectGroup = {
		label: string;
		items: SelectItem[];
	};
</script>

<script lang="ts">
	import { Select } from 'bits-ui';
	import { Check, ChevronDown } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		value?: string;
		items?: SelectItem[];
		groups?: SelectGroup[];
		placeholder?: string;
		label?: string;
		hint?: string;
		error?: string;
		disabled?: boolean;
		name?: string;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		onValueChange?: (value: string) => void;
		class?: string;
		triggerClass?: string;
	};

	let {
		value = $bindable(''),
		items,
		groups,
		placeholder = 'Select an option...',
		label,
		hint,
		error,
		disabled = false,
		name,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		onValueChange,
		class: className = '',
		triggerClass = ''
	}: Props = $props();

	const uid = $props.id();
	const selectId = $derived(id ?? uid);

	const allItems = $derived<SelectItem[]>([
		...(items ?? []),
		...(groups?.flatMap((group) => group.items) ?? [])
	]);

	const rootItems = $derived(
		allItems.map(({ value: itemValue, label: itemLabel, disabled: itemDisabled }) => ({
			value: itemValue,
			label: itemLabel,
			disabled: itemDisabled
		}))
	);

	const selectedItem = $derived(allItems.find((item) => item.value === value));

	const messageId = $derived(error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined);
	const describedBy = $derived([ariaDescribedby, messageId].filter(Boolean).join(' ') || undefined);
</script>

{#snippet optionItem(item: SelectItem)}
	<Select.Item
		value={item.value}
		label={item.label}
		disabled={item.disabled}
		class="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-sm text-foreground transition-colors outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-surface-subtle"
	>
		{#snippet children({ selected })}
			<div class="flex min-w-0 flex-1 items-start gap-2">
				{#if item.icon}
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
	</Select.Item>
{/snippet}

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={selectId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}

	<Select.Root type="single" bind:value items={rootItems} {disabled} {name} {onValueChange}>
		<Select.Trigger
			id={selectId}
			aria-label={ariaLabel}
			aria-invalid={error ? true : undefined}
			aria-describedby={describedBy}
			class={cn(
				'group flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border bg-surface px-3 text-left text-sm text-foreground transition-all',
				'focus-visible:ring-2 focus-visible:outline-none',
				'disabled:cursor-not-allowed disabled:opacity-50',
				error
					? 'border-pop-coral focus-visible:border-pop-coral focus-visible:ring-pop-coral/25 data-[state=open]:border-pop-coral data-[state=open]:ring-2 data-[state=open]:ring-pop-coral/25'
					: 'border-border focus-visible:border-primary focus-visible:ring-primary/25 data-[state=open]:border-primary data-[state=open]:ring-2 data-[state=open]:ring-primary/25',
				triggerClass
			)}
		>
			<span class="flex min-w-0 flex-1 items-center gap-2">
				{#if selectedItem}
					{#if selectedItem.icon}
						{@const SelectedIcon = selectedItem.icon}
						<SelectedIcon class="h-4 w-4 shrink-0 text-muted-foreground" />
					{/if}
					<span class="truncate text-foreground">{selectedItem.label}</span>
				{:else}
					<span class="truncate text-muted-foreground/70">{placeholder}</span>
				{/if}
			</span>
			<ChevronDown
				class="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-data-[state=open]:rotate-180"
			/>
		</Select.Trigger>

		<Select.Portal>
			<Select.Content forceMount sideOffset={6} align="start">
				{#snippet child({ wrapperProps, props, open })}
					{#if open}
						<div {...wrapperProps}>
							<div
								{...props}
								transition:fly={{ y: -4, duration: 150 }}
								class="z-50 min-w-(--bits-select-anchor-width) rounded-xl border border-border bg-surface p-1 text-foreground shadow-lg"
							>
								<Select.Viewport class="max-h-64 space-y-0.5">
									{#if items && items.length > 0}
										{#each items as item (item.value)}
											{@render optionItem(item)}
										{/each}
									{/if}
									{#if groups && groups.length > 0}
										{#each groups as group, groupIndex (group.label)}
											{#if groupIndex > 0 || (items && items.length > 0)}
												<div class="my-1 h-px bg-border" role="separator"></div>
											{/if}
											<Select.Group>
												<Select.GroupHeading
													class="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
												>
													{group.label}
												</Select.GroupHeading>
												{#each group.items as item (item.value)}
													{@render optionItem(item)}
												{/each}
											</Select.Group>
										{/each}
									{/if}
									{#if allItems.length === 0}
										<p class="px-2.5 py-2 text-xs text-muted-foreground">No options available.</p>
									{/if}
								</Select.Viewport>
							</div>
						</div>
					{/if}
				{/snippet}
			</Select.Content>
		</Select.Portal>
	</Select.Root>

	{#if error}
		<p id={`${selectId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${selectId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
