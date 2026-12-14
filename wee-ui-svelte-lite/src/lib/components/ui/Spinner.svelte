<script lang="ts" module>
	export type SpinnerSize = 'sm' | 'md' | 'lg';
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLSpanElement>, 'class'> & {
		size?: SpinnerSize;
		label?: string;
		showLabel?: boolean;
		class?: string;
	};

	let {
		size = 'md',
		label = 'Loading...',
		showLabel = false,
		class: className = '',
		...rest
	}: Props = $props();

	const sizeClasses: Record<SpinnerSize, string> = {
		sm: 'h-4 w-4',
		md: 'h-5 w-5',
		lg: 'h-8 w-8'
	};

	const labelSizeClasses: Record<SpinnerSize, string> = {
		sm: 'text-xs',
		md: 'text-sm',
		lg: 'text-base'
	};

	const hasCustomAriaName = $derived(Boolean(rest['aria-label'] || rest['aria-labelledby']));
</script>

<span
	role="status"
	aria-live="polite"
	{...rest}
	class={cn('inline-flex items-center', showLabel && label && 'gap-2', className)}
>
	<span class="inline-flex shrink-0 motion-reduce:animate-pulse" aria-hidden="true">
		<svg
			class={cn('animate-spin motion-reduce:animate-none', sizeClasses[size])}
			viewBox="0 0 24 24"
			fill="none"
		>
			<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.5" class="opacity-20" />
			<path
				d="M12 3a9 9 0 0 1 9 9"
				stroke="currentColor"
				stroke-width="2.5"
				stroke-linecap="round"
			/>
		</svg>
	</span>
	{#if showLabel && label}
		<span class={cn('font-medium', labelSizeClasses[size])}>{label}</span>
	{:else if label && !hasCustomAriaName}
		<span class="sr-only">{label}</span>
	{/if}
</span>
