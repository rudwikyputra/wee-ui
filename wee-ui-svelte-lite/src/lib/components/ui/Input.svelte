<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value' | 'id'> & {
		value?: string;
		label?: string;
		hint?: string;
		error?: string;
		id?: string;
		leading?: Snippet;
		trailing?: Snippet;
		class?: string;
		inputClass?: string;
	};

	let {
		value = $bindable(''),
		label,
		hint,
		error,
		id,
		leading,
		trailing,
		class: className = '',
		inputClass = '',
		...rest
	}: Props = $props();

	const uid = $props.id();
	const inputId = $derived(id ?? uid);
</script>

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={inputId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}
	<div
		class={cn(
			'flex h-9 items-center gap-2 rounded-lg border bg-surface px-3 text-sm text-foreground transition-all focus-within:ring-2',
			error
				? 'border-pop-coral focus-within:border-pop-coral focus-within:ring-pop-coral/25'
				: 'border-border focus-within:border-primary focus-within:ring-primary/25'
		)}
	>
		{#if leading}
			<span class="inline-flex shrink-0 items-center text-muted-foreground">
				{@render leading()}
			</span>
		{/if}
		<input
			id={inputId}
			bind:value
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
			class={cn(
				'w-full min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
				inputClass
			)}
			{...rest}
		/>
		{#if trailing}
			<span class="inline-flex shrink-0 items-center text-muted-foreground">
				{@render trailing()}
			</span>
		{/if}
	</div>
	{#if error}
		<p id={`${inputId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${inputId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
