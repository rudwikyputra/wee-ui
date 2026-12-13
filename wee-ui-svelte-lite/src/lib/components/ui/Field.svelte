<script lang="ts" module>
	export type FieldOrientation = 'vertical' | 'horizontal';

	export type FieldControlProps = {
		id: string;
		describedBy?: string;
		invalid?: boolean;
		disabled?: boolean;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import Label from '#lib/components/ui/Label.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		label?: string;
		hint?: string;
		error?: string;
		required?: boolean;
		optional?: boolean;
		disabled?: boolean;
		orientation?: FieldOrientation;
		id?: string;
		children?: Snippet<[FieldControlProps]>;
		labelExtra?: Snippet;
		class?: string;
		labelClass?: string;
		controlClass?: string;
	};

	let {
		label,
		hint,
		error,
		required = false,
		optional = false,
		disabled = false,
		orientation = 'vertical',
		id,
		children,
		labelExtra,
		class: className = '',
		labelClass = '',
		controlClass = ''
	}: Props = $props();

	const uid = $props.id();
	const fieldId = $derived(id ?? uid);
	const hintId = $derived(hint && !error ? `${fieldId}-hint` : undefined);
	const errorId = $derived(error ? `${fieldId}-error` : undefined);
	const describedBy = $derived(errorId ?? hintId);
	const invalid = $derived(Boolean(error));
</script>

<div
	data-invalid={invalid ? '' : undefined}
	data-disabled={disabled ? '' : undefined}
	class={cn(
		orientation === 'horizontal'
			? 'space-y-1.5 sm:grid sm:grid-cols-[160px_minmax(0,1fr)] sm:items-start sm:gap-4 sm:space-y-0'
			: 'space-y-1.5',
		className
	)}
>
	{#if label || labelExtra}
		{#if labelExtra}
			<div
				class={cn(
					'flex items-center justify-between gap-2',
					!label && 'justify-end',
					orientation === 'horizontal' && 'sm:flex-col sm:items-start sm:gap-1 sm:pt-2'
				)}
			>
				{#if label}
					<Label for={fieldId} {required} {optional} {disabled} class={labelClass}>
						{label}
					</Label>
				{/if}
				{@render labelExtra()}
			</div>
		{:else if label}
			<Label
				for={fieldId}
				{required}
				{optional}
				{disabled}
				class={cn('flex w-fit', orientation === 'horizontal' && 'sm:pt-2', labelClass)}
			>
				{label}
			</Label>
		{/if}
	{/if}

	<div
		class={cn(
			'space-y-1.5',
			orientation === 'horizontal' && 'sm:col-start-2',
			invalid && [
				'[&_input[aria-invalid=true]]:border-pop-coral',
				'[&_input[aria-invalid=true]]:focus:border-pop-coral',
				'[&_input[aria-invalid=true]]:focus:ring-pop-coral/25',
				'[&_div:has(>input[aria-invalid=true])]:border-pop-coral',
				'[&_div:has(>input[aria-invalid=true])]:focus-within:border-pop-coral',
				'[&_div:has(>input[aria-invalid=true])]:focus-within:ring-pop-coral/25',
				'[&_textarea[aria-invalid=true]]:border-pop-coral',
				'[&_textarea[aria-invalid=true]]:focus:border-pop-coral',
				'[&_textarea[aria-invalid=true]]:focus:ring-pop-coral/25',
				'[&_select[aria-invalid=true]]:border-pop-coral',
				'[&_select[aria-invalid=true]]:focus:border-pop-coral',
				'[&_select[aria-invalid=true]]:focus:ring-pop-coral/25',
				'[&_[data-select-trigger]]:border-pop-coral',
				'[&_[data-select-trigger]]:focus-visible:border-pop-coral',
				'[&_[data-select-trigger]]:focus-visible:ring-pop-coral/25',
				'[&_[data-select-trigger]]:data-[state=open]:border-pop-coral',
				'[&_[data-select-trigger]]:data-[state=open]:ring-pop-coral/25'
			],
			controlClass
		)}
	>
		{@render children?.({ id: fieldId, describedBy, invalid, disabled })}
		{#if error}
			<p id={errorId} role="alert" class="text-xs text-pop-coral">{error}</p>
		{:else if hint}
			<p id={hintId} class="text-xs text-muted-foreground">{hint}</p>
		{/if}
	</div>
</div>
