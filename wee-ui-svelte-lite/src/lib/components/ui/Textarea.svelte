<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLTextareaAttributes, 'class' | 'value' | 'id' | 'rows' | 'maxlength'> & {
		value?: string;
		label?: string;
		hint?: string;
		error?: string;
		id?: string;
		rows?: number;
		autoResize?: boolean;
		maxlength?: number;
		showCount?: boolean;
		disabled?: boolean;
		class?: string;
		textareaClass?: string;
	};

	let {
		value = $bindable(''),
		label,
		hint,
		error,
		id,
		rows = 3,
		autoResize = false,
		maxlength,
		showCount = false,
		disabled = false,
		class: className = '',
		textareaClass = '',
		'aria-describedby': ariaDescribedBy,
		...rest
	}: Props = $props();

	const uid = $props.id();
	const textareaId = $derived(id ?? uid);

	let textareaEl = $state<HTMLTextAreaElement | null>(null);

	const charCount = $derived((value ?? '').length);
	const isNearLimit = $derived(
		maxlength !== undefined && maxlength > 0 && charCount >= maxlength * 0.9
	);
	const messageId = $derived(
		error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined
	);
	const countId = $derived(showCount ? `${textareaId}-count` : undefined);
	const describedBy = $derived(
		[messageId, countId, ariaDescribedBy].filter(Boolean).join(' ') || undefined
	);

	$effect(() => {
		if (!textareaEl) return;
		if (!autoResize) {
			textareaEl.style.height = '';
			return;
		}
		const current = value ?? '';
		if (current.length >= 0) {
			textareaEl.style.height = 'auto';
			if (textareaEl.scrollHeight > 0) {
				textareaEl.style.height = `${textareaEl.scrollHeight}px`;
			}
		}
	});
</script>

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={textareaId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}
	<textarea
		bind:this={textareaEl}
		id={textareaId}
		bind:value
		{rows}
		{maxlength}
		{disabled}
		aria-invalid={error ? true : undefined}
		aria-describedby={describedBy}
		class={cn(
			'block w-full min-w-0 rounded-lg border bg-surface px-3 py-2 text-sm text-foreground transition placeholder:text-muted-foreground/70 focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
			autoResize ? 'resize-none overflow-hidden' : 'resize-y',
			error
				? 'border-pop-coral focus:border-pop-coral focus:ring-pop-coral/25'
				: 'border-border focus:border-primary focus:ring-primary/25',
			textareaClass
		)}
		{...rest}></textarea>
	{#if error || hint || showCount}
		<div class="flex items-start justify-between gap-3">
			{#if error}
				<p id={messageId} class="text-xs text-pop-coral">{error}</p>
			{:else if hint}
				<p id={messageId} class="text-xs text-muted-foreground">{hint}</p>
			{/if}
			{#if showCount}
				<span
					id={countId}
					class={cn(
						'ml-auto shrink-0 font-mono text-xs whitespace-nowrap tabular-nums',
						error || isNearLimit ? 'text-pop-coral' : 'text-muted-foreground'
					)}
				>
					{maxlength !== undefined ? `${charCount} / ${maxlength}` : `${charCount}`}
				</span>
			{/if}
		</div>
	{/if}
</div>
