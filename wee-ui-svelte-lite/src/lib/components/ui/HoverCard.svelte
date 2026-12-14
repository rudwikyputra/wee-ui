<script lang="ts" module>
	export type HoverCardSide = 'top' | 'right' | 'bottom' | 'left';
	export type HoverCardAlign = 'start' | 'center' | 'end';
	/** Props to spread on the link that opens the card. */
	export type HoverCardTriggerProps = Record<string, unknown>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { LinkPreview } from 'bits-ui';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		open?: boolean;
		side?: HoverCardSide;
		align?: HoverCardAlign;
		sideOffset?: number;
		/** Milliseconds before the card opens on hover. */
		openDelay?: number;
		/** Milliseconds before the card closes after the pointer leaves. */
		closeDelay?: number;
		/** Render the link that opens the card and spread `props` on it. */
		trigger: Snippet<[{ props: HoverCardTriggerProps }]>;
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		side = 'bottom',
		align = 'center',
		sideOffset = 8,
		openDelay = 500,
		closeDelay = 200,
		trigger,
		children,
		class: className = ''
	}: Props = $props();

	const offsets: Record<HoverCardSide, { x: number; y: number }> = {
		top: { x: 0, y: 4 },
		right: { x: -4, y: 0 },
		bottom: { x: 0, y: -4 },
		left: { x: 4, y: 0 }
	};
</script>

<LinkPreview.Root bind:open {openDelay} {closeDelay}>
	<LinkPreview.Trigger>
		{#snippet child({ props })}
			{@render trigger({ props })}
		{/snippet}
	</LinkPreview.Trigger>
	<LinkPreview.Portal>
		<LinkPreview.Content forceMount {side} {align} {sideOffset}>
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
						</div>
					</div>
				{/if}
			{/snippet}
		</LinkPreview.Content>
	</LinkPreview.Portal>
</LinkPreview.Root>
