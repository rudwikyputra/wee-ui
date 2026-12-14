<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Inbox } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'title'> & {
		title: string;
		description?: string;
		compact?: boolean;
		bordered?: boolean;
		icon?: Snippet;
		action?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		title,
		description,
		compact = false,
		bordered = true,
		icon,
		action,
		children,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<div
	class={cn(
		'flex flex-col items-center justify-center text-center',
		bordered && 'rounded-xl border border-dashed border-border bg-surface-subtle/40',
		compact ? 'px-4 py-7' : 'px-6 py-12',
		className
	)}
	{...rest}
>
	<div
		class={cn(
			'flex shrink-0 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground',
			compact ? 'mb-3 h-9 w-9' : 'mb-4 h-11 w-11'
		)}
		aria-hidden="true"
	>
		{#if icon}
			{@render icon()}
		{:else}
			<Inbox class={compact ? 'h-4 w-4' : 'h-5 w-5'} />
		{/if}
	</div>

	<p class={cn('font-semibold tracking-tight text-foreground', compact ? 'text-sm' : 'text-base')}>
		{title}
	</p>

	{#if description}
		<p
			class={cn(
				'max-w-sm leading-relaxed text-muted-foreground',
				compact ? 'mt-1 text-xs' : 'mt-1.5 text-sm'
			)}
		>
			{description}
		</p>
	{/if}

	{#if children}
		<div class={cn('max-w-sm text-muted-foreground', compact ? 'mt-2 text-xs' : 'mt-2.5 text-sm')}>
			{@render children()}
		</div>
	{/if}

	{#if action}
		<div class={cn('flex flex-wrap items-center justify-center gap-2', compact ? 'mt-4' : 'mt-5')}>
			{@render action()}
		</div>
	{/if}
</div>
