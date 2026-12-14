<script lang="ts" module>
	export type PopoverSide = 'top' | 'right' | 'bottom' | 'left';
	export type PopoverAlign = 'start' | 'center' | 'end';
	/** Props to spread on the element that opens the popover. */
	export type PopoverTriggerProps = Record<string, unknown>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Popover } from 'bits-ui';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		open?: boolean;
		side?: PopoverSide;
		align?: PopoverAlign;
		sideOffset?: number;
		arrow?: boolean;
		/** Accessible name for the panel when it has no visible heading. */
		label?: string;
		/** Render the element that opens the popover and spread `props` on it. */
		trigger: Snippet<[{ props: PopoverTriggerProps }]>;
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		side = 'bottom',
		align = 'center',
		sideOffset = 8,
		arrow = false,
		label,
		trigger,
		children,
		class: className = ''
	}: Props = $props();

	// Slide in from the trigger: a popover under the trigger drops down a little.
	const offsets: Record<PopoverSide, { x: number; y: number }> = {
		top: { x: 0, y: 4 },
		right: { x: -4, y: 0 },
		bottom: { x: 0, y: -4 },
		left: { x: 4, y: 0 }
	};
</script>

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet child({ props })}
			{@render trigger({ props })}
		{/snippet}
	</Popover.Trigger>
	<Popover.Portal>
		<Popover.Content forceMount {side} {align} {sideOffset} aria-label={label}>
			{#snippet child({ wrapperProps, props, open: isOpen })}
				{#if isOpen}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:fly={{ ...offsets[side], duration: 150 }}
							class={cn(
								'z-50 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface p-4 text-sm text-foreground shadow-lg focus:outline-none',
								className
							)}
						>
							{@render children?.()}
							{#if arrow}
								<Popover.Arrow class="text-surface" width={14} height={7}>
									<svg width="14" height="7" viewBox="0 0 14 7" aria-hidden="true" class="block">
										<path d="M0 0 L7 7 L14 0 Z" fill="currentColor" />
										<path d="M0 0 L7 7 L14 0" fill="none" stroke="var(--border)" />
									</svg>
								</Popover.Arrow>
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</Popover.Content>
	</Popover.Portal>
</Popover.Root>
