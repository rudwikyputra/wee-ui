<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	export type KbdSize = 'sm' | 'md';

	type Props = Omit<HTMLAttributes<HTMLElement>, 'class'> & {
		size?: KbdSize;
		class?: string;
		children?: Snippet;
	};

	let { size = 'md', class: className = '', children, ...rest }: Props = $props();

	const sizeClasses: Record<KbdSize, string> = {
		sm: 'h-5 min-w-5 px-1 text-[10px]',
		md: 'h-6 min-w-6 px-1.5 text-[11px]'
	};
</script>

<kbd
	class={cn(
		'inline-flex items-center justify-center rounded-md border border-border bg-surface font-mono leading-none font-medium text-muted-foreground shadow-[inset_0_-1px_0_var(--border)] select-none',
		sizeClasses[size],
		className
	)}
	{...rest}
>
	{@render children?.()}
</kbd>
