<script lang="ts" module>
	export type SeparatorOrientation = 'horizontal' | 'vertical';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Separator } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		orientation?: SeparatorOrientation;
		/**
		 * True when the line is only visual. Screen readers skip it.
		 * Set false when it splits real sections of content.
		 */
		decorative?: boolean;
		/** Text in the middle of a horizontal line, for example "or". */
		label?: string;
		/** Custom middle content. Takes the place of `label`. */
		children?: Snippet;
		class?: string;
	};

	let {
		orientation = 'horizontal',
		decorative = true,
		label,
		children,
		class: className = ''
	}: Props = $props();

	const hasLabel = $derived(orientation === 'horizontal' && (Boolean(label) || Boolean(children)));
</script>

{#if hasLabel}
	<div
		role={decorative ? 'none' : 'separator'}
		aria-orientation={decorative ? undefined : 'horizontal'}
		class={cn('flex w-full items-center gap-3', className)}
	>
		<Separator.Root decorative class="h-px flex-1 bg-border" />
		<span class="shrink-0 text-xs font-medium text-muted-foreground">
			{#if children}
				{@render children()}
			{:else}
				{label}
			{/if}
		</span>
		<Separator.Root decorative class="h-px flex-1 bg-border" />
	</div>
{:else}
	<Separator.Root
		{orientation}
		{decorative}
		class={cn(
			'shrink-0 bg-border',
			orientation === 'horizontal' ? 'h-px w-full' : 'h-full min-h-4 w-px self-stretch',
			className
		)}
	/>
{/if}
