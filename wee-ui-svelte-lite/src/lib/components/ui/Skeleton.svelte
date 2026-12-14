<script lang="ts" module>
	export type SkeletonVariant = 'text' | 'circle' | 'rect';
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> & {
		variant?: SkeletonVariant;
		lines?: number;
		width?: string;
		height?: string;
		animate?: boolean;
		class?: string;
	};

	let {
		variant = 'rect',
		lines = 1,
		width,
		height,
		animate = true,
		class: className = '',
		...rest
	}: Props = $props();

	const variantClasses: Record<SkeletonVariant, string> = {
		text: 'h-4 w-full rounded-md',
		circle: 'h-10 w-10 shrink-0 rounded-full',
		rect: 'h-24 w-full rounded-xl'
	};

	const lineCount = $derived(
		variant === 'text' && Number.isFinite(lines) ? Math.max(1, Math.floor(lines)) : 1
	);
	const lineIndices = $derived(Array.from({ length: lineCount }, (_, index) => index));
	const pulseClass = $derived(animate ? 'animate-pulse motion-reduce:animate-none' : '');
</script>

{#if lineCount > 1}
	<div
		{...rest}
		aria-hidden="true"
		class={cn('flex w-full flex-col gap-2', className)}
		style:width={width || undefined}
	>
		{#each lineIndices as index (index)}
			<div
				class={cn(
					'h-4 rounded-md border border-border/40 bg-surface-subtle',
					index === lineCount - 1 ? 'w-3/4' : 'w-full',
					pulseClass
				)}
				style:height={height || undefined}
			></div>
		{/each}
	</div>
{:else}
	<div
		{...rest}
		aria-hidden="true"
		class={cn(
			'border border-border/40 bg-surface-subtle',
			variantClasses[variant],
			pulseClass,
			className
		)}
		style:width={width || undefined}
		style:height={height || undefined}
	></div>
{/if}
