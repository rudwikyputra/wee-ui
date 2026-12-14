<script lang="ts" module>
	export type StatusDotVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';
	export type StatusDotSize = 'sm' | 'md' | 'lg';
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'class'> & {
		variant?: StatusDotVariant;
		pulse?: boolean;
		label?: string;
		size?: StatusDotSize;
		class?: string;
	};

	let {
		variant = 'neutral',
		pulse = false,
		label,
		size = 'md',
		class: className = '',
		...rest
	}: Props = $props();

	const dotClasses: Record<StatusDotVariant, string> = {
		success: 'bg-pop-mint',
		warning: 'bg-pop-amber',
		danger: 'bg-pop-coral',
		info: 'bg-pop-sky',
		neutral: 'bg-muted-foreground'
	};

	const sizeClasses: Record<StatusDotSize, string> = {
		sm: 'h-2 w-2',
		md: 'h-2.5 w-2.5',
		lg: 'h-3 w-3'
	};

	const labelSizeClasses: Record<StatusDotSize, string> = {
		sm: 'text-xs',
		md: 'text-sm',
		lg: 'text-sm font-medium'
	};
</script>

<span class={cn('inline-flex items-center gap-2', className)} {...rest}>
	<span
		class={cn('relative inline-flex shrink-0 items-center justify-center', sizeClasses[size])}
		aria-hidden="true"
	>
		{#if pulse}
			<span
				class={cn(
					'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
					dotClasses[variant]
				)}
			></span>
		{/if}
		<span class={cn('relative inline-flex rounded-full', sizeClasses[size], dotClasses[variant])}
		></span>
	</span>
	{#if label}
		<span class={cn('text-foreground', labelSizeClasses[size])}>{label}</span>
	{/if}
</span>
