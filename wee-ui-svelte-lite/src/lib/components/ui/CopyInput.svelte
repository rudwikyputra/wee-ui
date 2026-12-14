<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { Check, Copy } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value' | 'id' | 'readonly'> & {
		value?: string;
		label?: string;
		hint?: string;
		id?: string;
		mono?: boolean;
		copiedDuration?: number;
		onCopy?: (value: string) => void;
		class?: string;
		inputClass?: string;
	};

	let {
		value = '',
		label,
		hint,
		id,
		mono = true,
		copiedDuration = 2000,
		onCopy,
		class: className = '',
		inputClass = '',
		...rest
	}: Props = $props();

	const uid = $props.id();
	const inputId = $derived(id ?? uid);

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	$effect(() => {
		return () => {
			if (timer) clearTimeout(timer);
		};
	});

	async function handleCopy() {
		if (!value) return;
		try {
			await navigator.clipboard.writeText(value);
		} catch {
			// Fallback if clipboard API is unavailable
			const textarea = document.createElement('textarea');
			textarea.value = value;
			textarea.setAttribute('readonly', '');
			textarea.style.position = 'absolute';
			textarea.style.left = '-9999px';
			document.body.appendChild(textarea);
			textarea.select();
			document.execCommand('copy');
			document.body.removeChild(textarea);
		}

		copied = true;
		onCopy?.(value);
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => {
			copied = false;
		}, copiedDuration);
	}
</script>

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={inputId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}

	<div
		class="flex h-9 items-center overflow-hidden rounded-lg border border-border bg-surface-subtle/60 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25"
	>
		<input
			id={inputId}
			type="text"
			readonly
			{value}
			aria-describedby={hint ? `${inputId}-hint` : undefined}
			onclick={(e) => e.currentTarget.select()}
			class={cn(
				'w-full min-w-0 bg-transparent px-3 text-sm text-foreground select-all focus:outline-none',
				mono && 'font-mono text-xs',
				inputClass
			)}
			{...rest}
		/>
		<button
			type="button"
			onclick={handleCopy}
			aria-label={copied ? 'Copied!' : 'Copy to clipboard'}
			class={cn(
				'inline-flex h-full shrink-0 items-center gap-1.5 border-l border-border bg-surface px-3 text-xs font-medium transition-all duration-150 hover:bg-surface-subtle focus:outline-none active:scale-[0.98]',
				copied ? 'text-pop-mint' : 'text-muted-foreground hover:text-foreground'
			)}
		>
			{#if copied}
				<Check class="h-3.5 w-3.5" />
				<span>Copied!</span>
			{:else}
				<Copy class="h-3.5 w-3.5" />
				<span>Copy</span>
			{/if}
		</button>
	</div>

	{#if hint}
		<p id={`${inputId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
