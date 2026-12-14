<script lang="ts">
	import { X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		tags?: string[];
		maxTags?: number;
		label?: string;
		hint?: string;
		error?: string;
		placeholder?: string;
		disabled?: boolean;
		id?: string;
		name?: string;
		onTagsChange?: (tags: string[]) => void;
		class?: string;
	};

	let {
		tags = $bindable<string[]>([]),
		maxTags,
		label,
		hint,
		error,
		placeholder = 'Add tag...',
		disabled = false,
		id,
		name,
		onTagsChange,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const inputId = $derived(id ?? uid);

	let inputEl = $state<HTMLInputElement | null>(null);
	let inputValue = $state('');

	const isAtLimit = $derived(maxTags !== undefined && tags.length >= maxTags);
	const messageId = $derived(error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined);

	function addTagsFromRaw(raw: string) {
		if (disabled) return;
		const parts = raw
			.split(',')
			.map((part) => part.trim())
			.filter(Boolean);

		if (parts.length === 0) return;

		const next = [...tags];
		for (const part of parts) {
			if (maxTags !== undefined && next.length >= maxTags) break;
			if (!next.includes(part)) {
				next.push(part);
			}
		}

		if (next.length !== tags.length) {
			tags = next;
			onTagsChange?.(tags);
		}
	}

	function removeTag(index: number) {
		if (disabled) return;
		tags = tags.filter((_, i) => i !== index);
		onTagsChange?.(tags);
		inputEl?.focus();
	}

	function handleKeydown(e: KeyboardEvent) {
		if (disabled) return;

		if (e.key === 'Enter' || e.key === ',') {
			e.preventDefault();
			if (inputValue.trim()) {
				addTagsFromRaw(inputValue);
				inputValue = '';
			}
		} else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
			e.preventDefault();
			tags = tags.slice(0, -1);
			onTagsChange?.(tags);
		}
	}

	function handleInput(e: Event) {
		const target = e.currentTarget as HTMLInputElement;
		if (target.value.includes(',')) {
			const segments = target.value.split(',');
			const trailing = segments.pop() ?? '';
			addTagsFromRaw(segments.join(','));
			inputValue = trailing;
		}
	}

	function handleBlur() {
		if (inputValue.trim()) {
			addTagsFromRaw(inputValue);
			inputValue = '';
		}
	}
</script>

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<div class="flex items-center justify-between gap-2">
			<label for={inputId} class="block text-xs font-medium text-foreground">
				{label}
			</label>
			{#if maxTags !== undefined}
				<span class="font-mono text-xs text-muted-foreground tabular-nums">
					{tags.length}/{maxTags}
				</span>
			{/if}
		</div>
	{/if}

	<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
	<div
		role="group"
		aria-label={label ?? 'Tags'}
		onmousedown={(e) => {
			if (e.target === e.currentTarget && !disabled) {
				e.preventDefault();
				inputEl?.focus();
			}
		}}
		class={cn(
			'flex min-h-9 flex-wrap items-center gap-1.5 rounded-lg border bg-surface px-2.5 py-1.5 text-sm text-foreground transition-all focus-within:ring-2',
			error
				? 'border-pop-coral focus-within:border-pop-coral focus-within:ring-pop-coral/25'
				: 'border-border focus-within:border-primary focus-within:ring-primary/25',
			disabled && 'cursor-not-allowed opacity-50'
		)}
	>
		{#each tags as tag, index (tag)}
			<span
				class="inline-flex items-center gap-1 rounded-md border border-border bg-surface-subtle px-2 py-0.5 text-xs font-medium text-foreground"
			>
				<span>{tag}</span>
				<button
					type="button"
					{disabled}
					aria-label={`Remove ${tag}`}
					onclick={() => removeTag(index)}
					class="inline-flex h-3.5 w-3.5 items-center justify-center rounded-sm text-muted-foreground transition-all duration-150 hover:bg-border/60 hover:text-foreground focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed"
				>
					<X class="h-3 w-3" />
				</button>
			</span>
		{/each}

		<input
			bind:this={inputEl}
			id={inputId}
			type="text"
			{name}
			disabled={disabled || isAtLimit}
			bind:value={inputValue}
			placeholder={isAtLimit ? 'Max tags reached' : tags.length === 0 ? placeholder : ''}
			aria-invalid={error ? true : undefined}
			aria-describedby={messageId}
			onkeydown={handleKeydown}
			oninput={handleInput}
			onblur={handleBlur}
			class="min-w-24 flex-1 bg-transparent py-0.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:cursor-not-allowed"
		/>
	</div>

	{#if error}
		<p id={messageId} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={messageId} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
