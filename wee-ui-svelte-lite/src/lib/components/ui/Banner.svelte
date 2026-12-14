<script lang="ts" module>
	export type BannerVariant = 'info' | 'promo' | 'warning' | 'success';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { fade } from 'svelte/transition';
	import { AlertTriangle, CheckCircle2, Info, Sparkles, X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class'> & {
		variant?: BannerVariant;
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
		dismissible = false,
		open = $bindable(true),
		onDismiss,
		icon,
		action,
		children,
		class: className = '',
		...rest
	}: Props = $props();

	const variantClasses: Record<BannerVariant, string> = {
		info: 'border-pop-sky/25 bg-pop-sky/10 text-foreground',
		promo: 'border-primary/25 bg-primary/10 text-foreground',
		warning: 'border-pop-amber/25 bg-pop-amber/10 text-foreground',
		success: 'border-pop-mint/25 bg-pop-mint/10 text-foreground'
	};

	const iconClasses: Record<BannerVariant, string> = {
		info: 'text-pop-sky',
		promo: 'text-primary',
		warning: 'text-pop-amber',
		success: 'text-pop-mint'
	};

	const dismissClasses: Record<BannerVariant, string> = {
		info: 'hover:bg-pop-sky/15 focus-visible:ring-pop-sky/40',
		promo: 'hover:bg-primary/15 focus-visible:ring-primary/40',
		warning: 'hover:bg-pop-amber/15 focus-visible:ring-pop-amber/40',
		success: 'hover:bg-pop-mint/15 focus-visible:ring-pop-mint/40'
	};

	const defaultRole = $derived(variant === 'warning' ? 'status' : 'region');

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
			'flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-sm',
			variantClasses[variant],
			className
		)}
	>
		<div class="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5">
			<span class={cn('shrink-0', iconClasses[variant])} aria-hidden="true">
				{#if icon}
					{@render icon()}
				{:else if variant === 'promo'}
					<Sparkles class="h-4 w-4" />
				{:else if variant === 'warning'}
					<AlertTriangle class="h-4 w-4" />
				{:else if variant === 'success'}
					<CheckCircle2 class="h-4 w-4" />
				{:else}
					<Info class="h-4 w-4" />
				{/if}
			</span>

			{#if children}
				<div class="min-w-0 flex-1 leading-5 text-foreground">
					{@render children()}
				</div>
			{/if}

			{#if action}
				<div class="flex shrink-0 items-center gap-2">
					{@render action()}
				</div>
			{/if}
		</div>

		{#if dismissible}
			<button
				type="button"
				onclick={dismiss}
				class={cn(
					'-mr-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-150 select-none hover:text-foreground focus-visible:ring-2 focus-visible:outline-none active:scale-[0.95]',
					dismissClasses[variant]
				)}
				aria-label="Dismiss banner"
			>
				<X class="h-4 w-4" aria-hidden="true" />
			</button>
		{/if}
	</div>
{/if}
