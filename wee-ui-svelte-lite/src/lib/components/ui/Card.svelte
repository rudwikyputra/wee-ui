<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.ts';

	export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class'> & {
		padding?: CardPadding;
		hoverable?: boolean;
		class?: string;
		children?: Snippet;
	};

	let {
		padding = 'md',
		hoverable = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const paddingClasses: Record<CardPadding, string> = {
		none: 'p-0',
		sm: 'p-4',
		md: 'p-5',
		lg: 'p-6'
	};
</script>

<div
	class={cn(
		'rounded-xl border border-border bg-surface text-foreground',
		hoverable &&
			'transition-colors duration-150 hover:border-primary/40 hover:bg-surface-subtle/40',
		paddingClasses[padding],
		className
	)}
	{...rest}
>
	{@render children?.()}
</div>
