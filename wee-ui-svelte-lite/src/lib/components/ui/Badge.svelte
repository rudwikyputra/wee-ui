<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.ts';

	export type BadgeVariant = 'default' | 'violet' | 'mint' | 'amber' | 'coral' | 'sky' | 'outline';

	type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'class'> & {
		variant?: BadgeVariant;
		dot?: boolean;
		class?: string;
		children?: Snippet;
	};

	let {
		variant = 'default',
		dot = false,
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const variantClasses: Record<BadgeVariant, string> = {
		default: 'bg-surface-subtle text-foreground border-border',
		violet: 'bg-primary/12 text-primary border-primary/25',
		mint: 'bg-pop-mint/12 text-pop-mint border-pop-mint/25',
		amber: 'bg-pop-amber/12 text-pop-amber border-pop-amber/25',
		coral: 'bg-pop-coral/12 text-pop-coral border-pop-coral/25',
		sky: 'bg-pop-sky/12 text-pop-sky border-pop-sky/25',
		outline: 'bg-transparent text-muted-foreground border-border'
	};

	const dotClasses: Record<BadgeVariant, string> = {
		default: 'bg-muted-foreground',
		violet: 'bg-primary',
		mint: 'bg-pop-mint',
		amber: 'bg-pop-amber',
		coral: 'bg-pop-coral',
		sky: 'bg-pop-sky',
		outline: 'bg-muted-foreground'
	};
</script>

<span
	class={cn(
		'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5',
		variantClasses[variant],
		className
	)}
	{...rest}
>
	{#if dot}
		<span class={cn('h-1.5 w-1.5 rounded-full', dotClasses[variant])} aria-hidden="true"></span>
	{/if}
	{@render children?.()}
</span>
