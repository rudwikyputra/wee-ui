<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { Eye, EyeOff } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLInputAttributes, 'class' | 'value' | 'id' | 'type'> & {
		value?: string;
		label?: string;
		hint?: string;
		error?: string;
		showStrength?: boolean;
		id?: string;
		class?: string;
		inputClass?: string;
	};

	let {
		value = $bindable(''),
		label,
		hint,
		error,
		showStrength = false,
		id,
		disabled = false,
		class: className = '',
		inputClass = '',
		...rest
	}: Props = $props();

	const uid = $props.id();
	const inputId = $derived(id ?? uid);

	let visible = $state(false);

	const strength = $derived.by(() => {
		if (!value) {
			return {
				score: 0,
				label: '',
				barClass: 'bg-surface-subtle',
				textClass: 'text-muted-foreground'
			};
		}

		let score = 0;
		if (value.length >= 8) score++;
		if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
		if (/\d/.test(value)) score++;
		if (/[^A-Za-z0-9]/.test(value)) score++;

		if (score <= 1) {
			return { score: 1, label: 'Weak', barClass: 'bg-pop-coral', textClass: 'text-pop-coral' };
		}
		if (score === 2) {
			return { score: 2, label: 'Fair', barClass: 'bg-pop-amber', textClass: 'text-pop-amber' };
		}
		if (score === 3) {
			return { score: 3, label: 'Good', barClass: 'bg-pop-sky', textClass: 'text-pop-sky' };
		}
		return { score: 4, label: 'Strong', barClass: 'bg-pop-mint', textClass: 'text-pop-mint' };
	});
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
				: 'border-border focus-within:border-primary focus-within:ring-primary/25',
			disabled && 'opacity-50'
		)}
	>
		<input
			id={inputId}
			type={visible ? 'text' : 'password'}
			bind:value
			{disabled}
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
			class={cn(
				'w-full min-w-0 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none disabled:cursor-not-allowed',
				inputClass
			)}
			{...rest}
		/>
		<button
			type="button"
			{disabled}
			aria-label={visible ? 'Hide password' : 'Show password'}
			aria-pressed={visible}
			onclick={() => (visible = !visible)}
			class="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus:outline-none active:scale-[0.98] disabled:cursor-not-allowed"
		>
			{#if visible}
				<EyeOff class="h-4 w-4" />
			{:else}
				<Eye class="h-4 w-4" />
			{/if}
		</button>
	</div>

	{#if showStrength}
		<div class="space-y-1" aria-live="polite">
			<div class="grid grid-cols-4 gap-1.5">
				{#each [1, 2, 3, 4] as segment (segment)}
					<div
						class={cn(
							'h-1 rounded-full transition-colors duration-200',
							strength.score >= segment ? strength.barClass : 'bg-surface-subtle'
						)}
					></div>
				{/each}
			</div>
			{#if strength.label}
				<p class={cn('text-xs font-medium', strength.textClass)}>
					Password strength: {strength.label}
				</p>
			{/if}
		</div>
	{/if}

	{#if error}
		<p id={`${inputId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${inputId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
