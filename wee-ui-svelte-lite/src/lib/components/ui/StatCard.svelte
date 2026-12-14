<script lang="ts" module>
	export type StatTrend = 'up' | 'down' | 'neutral';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { Minus, TrendingDown, TrendingUp } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'title'> & {
		title: string;
		value: string | number;
		delta?: string;
		trend?: StatTrend;
		description?: string;
		hoverable?: boolean;
		icon?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		title,
		value,
		delta,
		trend = 'neutral',
		description,
		hoverable = false,
		icon,
		children,
		class: className = '',
		...rest
	}: Props = $props();

	const trendClasses: Record<StatTrend, string> = {
		up: 'bg-pop-mint/12 text-pop-mint',
		down: 'bg-pop-coral/12 text-pop-coral',
		neutral: 'bg-surface-subtle text-muted-foreground'
	};
</script>

<div
	class={cn(
		'rounded-xl border border-border bg-surface p-5 text-foreground',
		hoverable &&
			'transition-colors duration-150 hover:border-primary/40 hover:bg-surface-subtle/40',
		className
	)}
	{...rest}
>
	<div class="flex items-start justify-between gap-3">
		<p class="text-sm font-medium text-muted-foreground">{title}</p>
		{#if icon}
			<div
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-muted-foreground"
				aria-hidden="true"
			>
				{@render icon()}
			</div>
		{/if}
	</div>

	<div class="mt-2 flex flex-wrap items-baseline gap-2.5">
		<p class="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
			{value}
		</p>
		{#if delta}
			<span
				class={cn(
					'inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-xs font-medium tabular-nums',
					trendClasses[trend]
				)}
			>
				{#if trend === 'up'}
					<TrendingUp class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
				{:else if trend === 'down'}
					<TrendingDown class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
				{:else}
					<Minus class="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
				{/if}
				<span>{delta}</span>
			</span>
		{/if}
	</div>

	{#if description}
		<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">{description}</p>
	{/if}

	{#if children}
		<div class="mt-3">
			{@render children()}
		</div>
	{/if}
</div>
