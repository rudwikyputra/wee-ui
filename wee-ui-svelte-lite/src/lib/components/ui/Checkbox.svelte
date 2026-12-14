<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Checkbox as BitsCheckbox } from 'bits-ui';
	import { Check, Minus } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		checked?: boolean;
		indeterminate?: boolean;
		value?: string;
		label?: string;
		description?: string;
		disabled?: boolean;
		name?: string;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean;
		onCheckedChange?: (checked: boolean) => void;
		onIndeterminateChange?: (indeterminate: boolean) => void;
		class?: string;
		children?: Snippet;
	};

	let {
		checked = $bindable(false),
		indeterminate = $bindable(false),
		value,
		label,
		description,
		disabled = false,
		name,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedBy,
		'aria-invalid': ariaInvalid,
		onCheckedChange,
		onIndeterminateChange,
		class: className = '',
		children: labelContent
	}: Props = $props();

	const uid = $props.id();
	const boxId = $derived(id ?? uid);
	const hasContent = $derived(Boolean(label || description || labelContent));
	const descriptionId = $derived(description ? `${boxId}-description` : undefined);
	const describedBy = $derived(
		[ariaDescribedBy, descriptionId].filter(Boolean).join(' ') || undefined
	);
</script>

<div class={cn('group/checkbox flex items-start gap-2.5', className)}>
	<BitsCheckbox.Root
		id={boxId}
		bind:checked
		bind:indeterminate
		{value}
		{disabled}
		{name}
		{onCheckedChange}
		{onIndeterminateChange}
		aria-label={ariaLabel}
		aria-describedby={describedBy}
		aria-invalid={ariaInvalid ? true : undefined}
		class={cn(
			'inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[5px] border border-border bg-surface text-primary-foreground',
			'transition-all duration-150 active:scale-[0.95]',
			'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
			'data-[state=unchecked]:enabled:hover:border-primary/60',
			'data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground',
			'data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground',
			'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
			ariaInvalid &&
				'border-pop-coral focus-visible:ring-pop-coral/40 data-[state=checked]:border-pop-coral data-[state=indeterminate]:border-pop-coral data-[state=unchecked]:enabled:hover:border-pop-coral',
			hasContent && 'mt-0.5'
		)}
	>
		{#snippet children({ checked: isChecked, indeterminate: isIndeterminate })}
			{#if isIndeterminate}
				<Minus class="h-3 w-3" strokeWidth={3} />
			{:else if isChecked}
				<Check class="h-3 w-3" strokeWidth={3} />
			{/if}
		{/snippet}
	</BitsCheckbox.Root>

	{#if hasContent}
		<label
			for={boxId}
			class="grid cursor-pointer gap-0.5 select-none group-has-[button:disabled]/checkbox:cursor-not-allowed group-has-[button:disabled]/checkbox:opacity-50"
		>
			{#if labelContent}
				<span class="text-sm leading-5 font-medium text-foreground">
					{@render labelContent()}
				</span>
			{:else if label}
				<span class="text-sm leading-5 font-medium text-foreground">{label}</span>
			{/if}
			{#if description}
				<span id={descriptionId} class="text-xs leading-4 text-muted-foreground">
					{description}
				</span>
			{/if}
		</label>
	{/if}
</div>
