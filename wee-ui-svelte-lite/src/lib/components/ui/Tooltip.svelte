<script lang="ts" module>
	export type TooltipSide = 'top' | 'right' | 'bottom' | 'left';
	export type TooltipAlign = 'start' | 'center' | 'end';
	/** Props to spread on the element that shows the tooltip. */
	export type TooltipTriggerProps = Record<string, unknown>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tooltip } from 'bits-ui';
	import { fade } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		/** Tooltip text. Use the content snippet for richer content. */
		text?: string;
		/** Keys shown after the text, for example ['⌘', 'K']. */
		shortcut?: string[];
		open?: boolean;
		side?: TooltipSide;
		align?: TooltipAlign;
		sideOffset?: number;
		/** Milliseconds the pointer rests on the trigger before the tooltip shows. */
		delay?: number;
		arrow?: boolean;
		/** Render the element that shows the tooltip and spread `props` on it. */
		trigger: Snippet<[{ props: TooltipTriggerProps }]>;
		content?: Snippet;
		class?: string;
	};

	let {
		text,
		shortcut,
		open = $bindable(false),
		side = 'top',
		align = 'center',
		sideOffset = 6,
		delay = 300,
		arrow = false,
		trigger,
		content,
		class: className = ''
	}: Props = $props();
</script>

<Tooltip.Provider delayDuration={delay}>
	<Tooltip.Root bind:open>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				{@render trigger({ props })}
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Portal>
			<Tooltip.Content forceMount {side} {align} {sideOffset}>
				{#snippet child({ wrapperProps, props, open: isOpen })}
					{#if isOpen}
						<div {...wrapperProps}>
							<div
								{...props}
								transition:fade={{ duration: 100 }}
								class={cn(
									'z-50 flex max-w-xs items-center gap-2 rounded-lg bg-foreground px-2.5 py-1.5 text-xs font-medium text-background shadow-md',
									className
								)}
							>
								{#if content}
									{@render content()}
								{:else}
									<span>{text}</span>
								{/if}
								{#if shortcut?.length}
									<span class="flex items-center gap-0.5">
										{#each shortcut as key, i (i)}
											<kbd
												class="inline-flex h-4 min-w-4 items-center justify-center rounded border border-background/25 px-1 font-mono text-[10px] leading-none text-background/70"
											>
												{key}
											</kbd>
										{/each}
									</span>
								{/if}
								{#if arrow}
									<Tooltip.Arrow class="text-foreground" width={10} height={5} />
								{/if}
							</div>
						</div>
					{/if}
				{/snippet}
			</Tooltip.Content>
		</Tooltip.Portal>
	</Tooltip.Root>
</Tooltip.Provider>
