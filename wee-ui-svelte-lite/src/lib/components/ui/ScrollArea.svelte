<script lang="ts" module>
	export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';
	export type ScrollAreaType = 'hover' | 'scroll' | 'auto' | 'always';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ScrollArea, type ScrollAreaRootProps } from 'bits-ui';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<
		ScrollAreaRootProps,
		'class' | 'children' | 'child' | 'type' | 'scrollHideDelay'
	> & {
		orientation?: ScrollAreaOrientation;
		type?: ScrollAreaType;
		scrollHideDelay?: number;
		viewportClass?: string;
		class?: string;
		children?: Snippet;
	};

	let {
		orientation = 'vertical',
		type = 'hover',
		scrollHideDelay = 600,
		viewportClass = '',
		class: className = '',
		children,
		...rest
	}: Props = $props();

	const showVertical = $derived(orientation === 'vertical' || orientation === 'both');
	const showHorizontal = $derived(orientation === 'horizontal' || orientation === 'both');
</script>

<ScrollArea.Root
	{type}
	{scrollHideDelay}
	class={cn('relative overflow-hidden', className)}
	{...rest}
>
	<ScrollArea.Viewport class={cn('h-full w-full rounded-[inherit]', viewportClass)}>
		{@render children?.()}
	</ScrollArea.Viewport>
	{#if showVertical}
		<ScrollArea.Scrollbar
			orientation="vertical"
			class="flex h-full w-2.5 touch-none border-l border-l-transparent p-0.5 transition-colors select-none"
		>
			<ScrollArea.Thumb
				class="relative flex-1 rounded-full bg-border transition-colors hover:bg-muted-foreground/50"
			/>
		</ScrollArea.Scrollbar>
	{/if}
	{#if showHorizontal}
		<ScrollArea.Scrollbar
			orientation="horizontal"
			class="flex h-2.5 w-full touch-none flex-col border-t border-t-transparent p-0.5 transition-colors select-none"
		>
			<ScrollArea.Thumb
				class="relative flex-1 rounded-full bg-border transition-colors hover:bg-muted-foreground/50"
			/>
		</ScrollArea.Scrollbar>
	{/if}
	{#if orientation === 'both'}
		<ScrollArea.Corner />
	{/if}
</ScrollArea.Root>
