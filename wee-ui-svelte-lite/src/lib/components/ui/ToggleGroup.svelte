<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type ToggleGroupItem = {
		value: string;
		label?: string;
		icon?: Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;
		ariaLabel?: string;
		disabled?: boolean;
	};

	export type ToggleGroupType = 'single' | 'multiple';
</script>

<script lang="ts" generics="T extends ToggleGroupType = 'single'">
	import type { Snippet } from 'svelte';
	import { ToggleGroup } from 'bits-ui';
	import { cn } from '#lib/utils/cn.js';
	import {
		toggleBaseClasses,
		toggleSizeClasses,
		toggleVariantClasses,
		type ToggleSize,
		type ToggleVariant
	} from './Toggle.svelte';

	type ValueFor<M extends ToggleGroupType> = M extends 'multiple' ? string[] : string;

	type Props = {
		type?: T;
		value?: ValueFor<T>;
		items?: ToggleGroupItem[];
		variant?: ToggleVariant;
		size?: ToggleSize;
		disabled?: boolean;
		onValueChange?: (value: ValueFor<T>) => void;
		'aria-label'?: string;
		children?: Snippet;
		class?: string;
	};

	let {
		type = 'single' as T,
		value = $bindable(),
		items,
		variant = 'outline',
		size = 'md',
		disabled = false,
		onValueChange,
		'aria-label': ariaLabel,
		children,
		class: className = ''
	}: Props = $props();

	function getSingleValue(): string {
		return typeof value === 'string' ? value : '';
	}

	function setSingleValue(next: string) {
		value = next as ValueFor<T>;
	}

	function getMultipleValue(): string[] {
		return Array.isArray(value) ? value : [];
	}

	function setMultipleValue(next: string[]) {
		value = next as ValueFor<T>;
	}

	function handleSingleChange(next: string) {
		onValueChange?.(next as ValueFor<T>);
	}

	function handleMultipleChange(next: string[]) {
		onValueChange?.(next as ValueFor<T>);
	}

	const rootClass = $derived(cn('inline-flex flex-wrap items-center gap-1', className));
</script>

{#snippet renderItems()}
	{#if items}
		{#each items as item (item.value)}
			<ToggleGroup.Item
				value={item.value}
				disabled={disabled || Boolean(item.disabled)}
				aria-label={item.ariaLabel}
				class={cn(toggleBaseClasses, toggleVariantClasses[variant], toggleSizeClasses[size])}
			>
				{#if item.icon}
					{@const Icon = item.icon}
					<Icon class="h-4 w-4" />
				{/if}
				{#if item.label}
					<span>{item.label}</span>
				{/if}
			</ToggleGroup.Item>
		{/each}
	{:else}
		{@render children?.()}
	{/if}
{/snippet}

{#if type === 'multiple'}
	<ToggleGroup.Root
		type="multiple"
		bind:value={getMultipleValue, setMultipleValue}
		{disabled}
		aria-label={ariaLabel}
		onValueChange={handleMultipleChange}
		class={rootClass}
	>
		{@render renderItems()}
	</ToggleGroup.Root>
{:else}
	<ToggleGroup.Root
		type="single"
		bind:value={getSingleValue, setSingleValue}
		{disabled}
		aria-label={ariaLabel}
		onValueChange={handleSingleChange}
		class={rootClass}
	>
		{@render renderItems()}
	</ToggleGroup.Root>
{/if}
