<script lang="ts" module>
	export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { fade } from 'svelte/transition';
	import { AlertTriangle, CheckCircle2, Info, OctagonAlert, X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'title'> & {
		variant?: AlertVariant;
		title?: string;
		dismissible?: boolean;
		open?: boolean;
		onDismiss?: () => void;
		icon?: Snippet;
		action?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		variant = 'info',
		title,
		dismissible = false,
		open = $bindable(true),
		onDismiss,
		icon,
		action,
		children,
		class: className = '',
		...rest
	}: Props = $props();

	const variantClasses: Record<AlertVariant, string> = {
		info: 'border-pop-sky/25 bg-pop-sky/10 text-foreground',
		success: 'border-pop-mint/25 bg-pop-mint/10 text-foreground',
		warning: 'border-pop-amber/25 bg-pop-amber/10 text-foreground',
		danger: 'border-pop-coral/25 bg-pop-coral/10 text-foreground'
	};

	const iconClasses: Record<AlertVariant, string> = {
		info: 'text-pop-sky',
		success: 'text-pop-mint',
		warning: 'text-pop-amber',
		danger: 'text-pop-coral'
	};

	const dismissClasses: Record<AlertVariant, string> = {
		info: 'hover:bg-pop-sky/15 focus-visible:ring-pop-sky/40',
		success: 'hover:bg-pop-mint/15 focus-visible:ring-pop-mint/40',
		warning: 'hover:bg-pop-amber/15 focus-visible:ring-pop-amber/40',
		danger: 'hover:bg-pop-coral/15 focus-visible:ring-pop-coral/40'
	};

	const defaultRole = $derived(variant === 'warning' || variant === 'danger' ? 'alert' : 'status');

	function dismiss() {
		open = false;
		onDismiss?.();
	}
</script>

{#if open}
	<div
		transition:fade={{ duration: 150 }}
		{...rest}
		role={rest.role ?? defaultRole}
		class={cn(
			'flex w-full items-start gap-3 rounded-xl border p-4 text-sm',
			variantClasses[variant],
			className
		)}
	>
		<span class={cn('mt-0.5 shrink-0', iconClasses[variant])} aria-hidden="true">
			{#if icon}
				{@render icon()}
			{:else if variant === 'success'}
				<CheckCircle2 class="h-4 w-4" />
			{:else if variant === 'warning'}
				<AlertTriangle class="h-4 w-4" />
			{:else if variant === 'danger'}
				<OctagonAlert class="h-4 w-4" />
			{:else}
				<Info class="h-4 w-4" />
			{/if}
		</span>

		<div class="min-w-0 flex-1">
			{#if title}
				<p class="leading-5 font-semibold tracking-tight text-foreground">{title}</p>
			{/if}
			{#if children}
				<div class={cn('leading-5', title ? 'mt-1 text-foreground/80' : 'text-foreground')}>
					{@render children()}
				</div>
			{/if}
			{#if action}
				<div class="mt-3 flex flex-wrap items-center gap-2">
					{@render action()}
				</div>
			{/if}
		</div>

		{#if dismissible}
			<button
				type="button"
				onclick={dismiss}
				class={cn(
					'-mt-1 -mr-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-150 select-none hover:text-foreground focus-visible:ring-2 focus-visible:outline-none active:scale-[0.95]',
					dismissClasses[variant]
				)}
				aria-label="Dismiss alert"
			>
				<X class="h-4 w-4" aria-hidden="true" />
			</button>
		{/if}
	</div>
{/if}
