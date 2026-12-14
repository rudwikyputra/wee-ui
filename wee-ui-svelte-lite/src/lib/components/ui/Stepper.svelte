<script lang="ts" module>
	export type StepperOrientation = 'horizontal' | 'vertical';
	export type StepperStatus = 'completed' | 'active' | 'upcoming';
	export type StepperStep = {
		id?: string;
		title: string;
		description?: string;
		optional?: boolean;
		disabled?: boolean;
	};
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { Check } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = Omit<HTMLAttributes<HTMLElement>, 'class'> & {
		steps: StepperStep[];
		currentStep?: number;
		orientation?: StepperOrientation;
		clickable?: boolean;
		onStepClick?: (index: number, step: StepperStep) => void;
		class?: string;
	};

	let {
		steps,
		currentStep = $bindable(0),
		orientation = 'horizontal',
		clickable = false,
		onStepClick,
		class: className = '',
		...rest
	}: Props = $props();

	const isVertical = $derived(orientation === 'vertical');

	function getStatus(index: number): StepperStatus {
		if (index < currentStep) return 'completed';
		if (index === currentStep) return 'active';
		return 'upcoming';
	}

	function handleStepClick(index: number, step: StepperStep) {
		if (!clickable || step.disabled) return;
		currentStep = index;
		onStepClick?.(index, step);
	}
</script>

{#snippet stepBody(step: StepperStep, index: number, status: StepperStatus)}
	<span
		class={cn(
			'flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-semibold tabular-nums transition-all duration-150',
			status === 'completed' && 'border-primary bg-primary text-primary-foreground',
			status === 'active' && 'border-primary bg-surface text-primary ring-4 ring-primary/15',
			status === 'upcoming' && 'border-border bg-surface-subtle text-muted-foreground',
			clickable &&
				!step.disabled &&
				status === 'upcoming' &&
				'group-hover/step:border-primary/50 group-hover/step:text-foreground',
			clickable && !step.disabled && status === 'completed' && 'group-hover/step:brightness-110'
		)}
	>
		{#if status === 'completed'}
			<Check class="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
		{:else}
			{index + 1}
		{/if}
	</span>
	<span class="min-w-0 pt-1">
		<span class="flex flex-wrap items-center gap-1.5">
			<span
				class={cn(
					'text-sm leading-5 font-medium transition-colors duration-150',
					status === 'active' && 'font-semibold text-foreground',
					status === 'completed' && 'text-foreground',
					status === 'upcoming' && 'text-muted-foreground',
					clickable && !step.disabled && status === 'upcoming' && 'group-hover/step:text-foreground'
				)}
			>
				{step.title}
			</span>
			{#if step.optional}
				<span
					class="rounded border border-border bg-surface-subtle px-1.5 py-0.5 text-[10px] leading-none font-medium text-muted-foreground"
				>
					Optional
				</span>
			{/if}
		</span>
		{#if step.description}
			<span class="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
				{step.description}
			</span>
		{/if}
	</span>
{/snippet}

<nav aria-label="Progress" data-orientation={orientation} class={cn('w-full', className)} {...rest}>
	<ol class={cn('flex', isVertical ? 'flex-col' : 'flex-col sm:flex-row sm:items-start')}>
		{#each steps as step, index (step.id ?? index)}
			{@const status = getStatus(index)}
			{@const isLast = index === steps.length - 1}
			{@const connectorCompleted = index < currentStep}
			<li
				aria-current={status === 'active' ? 'step' : undefined}
				data-status={status}
				data-disabled={step.disabled ? '' : undefined}
				class={cn(
					'relative flex items-start',
					isVertical
						? !isLast && 'pb-6'
						: cn(
								!isLast && 'pb-6 sm:pb-0',
								!isLast ? 'sm:min-w-0 sm:flex-1' : 'sm:min-w-0 sm:flex-initial'
							)
				)}
			>
				{#if clickable}
					<button
						type="button"
						disabled={step.disabled}
						onclick={() => handleStepClick(index, step)}
						class={cn(
							'group/step flex min-w-0 flex-initial cursor-pointer items-start gap-2.5 rounded-lg text-left transition-all duration-150',
							'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none active:scale-[0.98]',
							'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100'
						)}
					>
						{@render stepBody(step, index, status)}
					</button>
				{:else}
					<div
						class={cn(
							'flex min-w-0 flex-initial items-start gap-2.5 text-left',
							step.disabled && 'opacity-50'
						)}
					>
						{@render stepBody(step, index, status)}
					</div>
				{/if}

				{#if !isLast}
					<span
						aria-hidden="true"
						class={cn(
							'pointer-events-none absolute top-8.5 bottom-1.5 left-3.5 w-px -translate-x-1/2 transition-colors duration-150',
							isVertical ? 'block' : 'sm:hidden',
							connectorCompleted ? 'bg-primary' : 'bg-border'
						)}
					></span>
					{#if !isVertical}
						<span
							aria-hidden="true"
							class={cn(
								'mx-3 mt-3.5 hidden h-px min-w-4 flex-1 transition-colors duration-150 sm:block',
								connectorCompleted ? 'bg-primary' : 'bg-border'
							)}
						></span>
					{/if}
				{/if}
			</li>
		{/each}
	</ol>
</nav>
