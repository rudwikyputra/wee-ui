<script lang="ts" module>
	export type RadioGroupItem = {
		value: string;
		label: string;
		description?: string;
		badge?: string;
		disabled?: boolean;
	};

	export type RadioGroupVariant = 'default' | 'card';
	export type RadioGroupOrientation = 'vertical' | 'horizontal';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { RadioGroup } from 'bits-ui';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		items: RadioGroupItem[];
		value?: string;
		orientation?: RadioGroupOrientation;
		variant?: RadioGroupVariant;
		disabled?: boolean;
		name?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		onValueChange?: (value: string) => void;
		item?: Snippet<[RadioGroupItem, boolean]>;
		class?: string;
	};

	let {
		items,
		value = $bindable(''),
		orientation = 'vertical',
		variant = 'default',
		disabled = false,
		name,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		onValueChange,
		item: itemSnippet,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
</script>

<RadioGroup.Root
	bind:value
	{orientation}
	{disabled}
	{name}
	aria-label={ariaLabel}
	aria-describedby={ariaDescribedby}
	{onValueChange}
	class={cn(
		variant === 'card'
			? orientation === 'horizontal'
				? 'grid w-full grid-cols-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]'
				: 'flex w-full flex-col gap-3'
			: orientation === 'horizontal'
				? 'flex flex-wrap items-start gap-4'
				: 'flex flex-col gap-3',
		className
	)}
>
	{#each items as entry, index (entry.value)}
		{@const itemId = `${uid}-item-${index}`}
		{@const isItemDisabled = disabled || Boolean(entry.disabled)}
		{#if variant === 'card'}
			<RadioGroup.Item
				id={itemId}
				value={entry.value}
				disabled={isItemDisabled}
				class={cn(
					'group flex w-full cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 text-left transition-all duration-150 select-none',
					'hover:border-primary/40 active:scale-[0.99]',
					'focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
					'data-[state=checked]:border-primary data-[state=checked]:bg-primary/5',
					'disabled:pointer-events-none disabled:opacity-50'
				)}
			>
				{#snippet children({ checked })}
					{#if itemSnippet}
						{@render itemSnippet(entry, checked)}
					{:else}
						<span
							class={cn(
								'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-surface transition-colors duration-150',
								checked ? 'border-primary' : 'border-border group-hover:border-primary/60'
							)}
							aria-hidden="true"
						>
							{#if checked}
								<span class="h-2 w-2 rounded-full bg-primary"></span>
							{/if}
						</span>
						<span class="min-w-0 flex-1">
							<span class="flex items-center justify-between gap-2">
								<span class="text-sm leading-5 font-medium text-foreground">{entry.label}</span>
								{#if entry.badge}
									<Badge
										variant={checked ? 'violet' : 'default'}
										class="shrink-0 whitespace-nowrap"
									>
										{entry.badge}
									</Badge>
								{/if}
							</span>
							{#if entry.description}
								<span class="mt-1 block text-xs leading-relaxed text-muted-foreground">
									{entry.description}
								</span>
							{/if}
						</span>
					{/if}
				{/snippet}
			</RadioGroup.Item>
		{:else}
			<div class="flex items-start gap-2.5">
				<RadioGroup.Item
					id={itemId}
					value={entry.value}
					disabled={isItemDisabled}
					class={cn(
						'mt-0.5 flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface transition-all duration-150 active:scale-[0.98]',
						'hover:border-primary/60',
						'focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
						'data-[state=checked]:border-primary',
						'disabled:pointer-events-none disabled:opacity-50'
					)}
				>
					{#snippet children({ checked })}
						{#if checked}
							<span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
						{/if}
					{/snippet}
				</RadioGroup.Item>
				<label
					for={itemId}
					class={cn(
						'flex min-w-0 flex-1 flex-col select-none',
						isItemDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
					)}
				>
					{#if itemSnippet}
						{@render itemSnippet(entry, value === entry.value)}
					{:else}
						<span
							class="inline-flex flex-wrap items-center gap-2 text-sm leading-5 font-medium text-foreground"
						>
							<span>{entry.label}</span>
							{#if entry.badge}
								<Badge
									variant={value === entry.value ? 'violet' : 'default'}
									class="shrink-0 whitespace-nowrap"
								>
									{entry.badge}
								</Badge>
							{/if}
						</span>
						{#if entry.description}
							<span class="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
								{entry.description}
							</span>
						{/if}
					{/if}
				</label>
			</div>
		{/if}
	{/each}
</RadioGroup.Root>
