<script lang="ts" module>
	export type ProgressColor = 'primary' | 'mint' | 'amber' | 'coral' | 'sky';
	export type ProgressSize = 'sm' | 'md' | 'lg';
</script>

<script lang="ts">
	import { Progress } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		value?: number | null;
		max?: number;
		indeterminate?: boolean;
		color?: ProgressColor;
		size?: ProgressSize;
		label?: string;
		showValue?: boolean;
		'aria-label'?: string;
		class?: string;
	};

	let {
		value = 0,
		max = 100,
		indeterminate = false,
		color = 'primary',
		size = 'md',
		label,
		showValue = false,
		'aria-label': ariaLabel,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const labelId = `${uid}-label`;

	const safeMax = $derived(Number.isFinite(max) && max > 0 ? max : 100);
	const isIndeterminate = $derived(indeterminate || value === null);
	const numericValue = $derived(typeof value === 'number' && Number.isFinite(value) ? value : 0);
	const clampedValue = $derived(Math.min(Math.max(numericValue, 0), safeMax));
	const percentage = $derived(Math.round((clampedValue / safeMax) * 100));

	const sizeClasses: Record<ProgressSize, string> = {
		sm: 'h-1.5',
		md: 'h-2.5',
		lg: 'h-3.5'
	};

	const colorClasses: Record<ProgressColor, string> = {
		primary: 'bg-primary',
		mint: 'bg-pop-mint',
		amber: 'bg-pop-amber',
		coral: 'bg-pop-coral',
		sky: 'bg-pop-sky'
	};
</script>

<div class={cn('w-full', className)}>
	{#if label || (showValue && !isIndeterminate)}
		<div class="mb-1.5 flex items-center justify-between gap-2">
			{#if label}
				<span id={labelId} class="text-xs font-medium text-foreground">{label}</span>
			{/if}
			{#if showValue && !isIndeterminate}
				<span class="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
					{percentage}%
				</span>
			{/if}
		</div>
	{/if}

	<Progress.Root
		value={isIndeterminate ? null : clampedValue}
		max={safeMax}
		aria-label={ariaLabel}
		aria-labelledby={!ariaLabel && label ? labelId : undefined}
		class={cn(
			'w-full overflow-hidden rounded-full border border-border bg-surface-subtle',
			sizeClasses[size]
		)}
	>
		<div
			class={cn(
				'h-full rounded-full',
				colorClasses[color],
				isIndeterminate
					? 'w-2/5 motion-reduce:translate-x-[75%] motion-reduce:animate-none'
					: 'transition-all duration-300 ease-out motion-reduce:transition-none'
			)}
			class:wee-progress-indeterminate={isIndeterminate}
			style:width={isIndeterminate ? undefined : `${(clampedValue / safeMax) * 100}%`}
		></div>
	</Progress.Root>
</div>

<style>
	@keyframes wee-progress-slide {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(250%);
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.wee-progress-indeterminate {
			animation: wee-progress-slide 1.4s cubic-bezier(0.65, 0, 0.35, 1) infinite;
		}
	}
</style>
