<script lang="ts" module>
	export type CheckboxOption = {
		value: string;
		label: string;
		description?: string;
		disabled?: boolean;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Checkbox as BitsCheckbox } from 'bits-ui';
	import { cn } from '#lib/utils/cn.js';
	import Checkbox from './Checkbox.svelte';

	type Props = {
		value?: string[];
		items?: CheckboxOption[];
		label?: string;
		orientation?: 'vertical' | 'horizontal';
		disabled?: boolean;
		name?: string;
		onValueChange?: (value: string[]) => void;
		children?: Snippet;
		class?: string;
	};

	let {
		value = $bindable([]),
		items,
		label,
		orientation = 'vertical',
		disabled = false,
		name,
		onValueChange,
		children,
		class: className = ''
	}: Props = $props();
</script>

<BitsCheckbox.Group
	bind:value
	{disabled}
	{name}
	{onValueChange}
	class={cn('flex flex-col gap-2.5', className)}
>
	{#if label}
		<BitsCheckbox.GroupLabel
			class="text-xs font-medium text-foreground data-disabled:cursor-not-allowed data-disabled:opacity-50"
		>
			{label}
		</BitsCheckbox.GroupLabel>
	{/if}
	<div
		class={cn(
			'flex',
			orientation === 'horizontal'
				? 'flex-row flex-wrap items-start gap-x-6 gap-y-2.5'
				: 'flex-col gap-2.5'
		)}
	>
		{#if items}
			{#each items as item (item.value)}
				<Checkbox
					value={item.value}
					label={item.label}
					description={item.description}
					disabled={item.disabled || disabled}
				/>
			{/each}
		{:else}
			{@render children?.()}
		{/if}
	</div>
</BitsCheckbox.Group>
