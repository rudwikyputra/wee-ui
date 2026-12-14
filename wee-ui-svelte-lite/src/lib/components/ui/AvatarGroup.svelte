<script lang="ts" module>
	import type { AvatarSize, AvatarStatus } from './Avatar.svelte';

	export type AvatarItem = {
		id?: string;
		src?: string;
		alt: string;
		fallback?: string;
		status?: AvatarStatus;
	};
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import Avatar from './Avatar.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> & {
		items: AvatarItem[];
		max?: number;
		size?: AvatarSize;
		class?: string;
	};

	let { items, max = 4, size = 'md', class: className = '', ...rest }: Props = $props();

	const spacingClasses: Record<AvatarSize, string> = {
		xs: '-space-x-1.5',
		sm: '-space-x-2',
		md: '-space-x-2.5',
		lg: '-space-x-3',
		xl: '-space-x-4'
	};

	const overflowSizeClasses: Record<AvatarSize, string> = {
		xs: 'h-6 min-w-6 px-1 text-[10px]',
		sm: 'h-8 min-w-8 px-1.5 text-xs',
		md: 'h-10 min-w-10 px-1.5 text-xs',
		lg: 'h-12 min-w-12 px-2 text-sm',
		xl: 'h-16 min-w-16 px-2.5 text-base'
	};

	const visibleLimit = $derived(Math.max(0, Math.floor(max)));
	const visibleItems = $derived(items.slice(0, visibleLimit));
	const overflowCount = $derived(Math.max(0, items.length - visibleItems.length));
</script>

<div class={cn('inline-flex items-center', spacingClasses[size], className)} {...rest}>
	{#each visibleItems as item, index (item.id ?? `${index}-${item.alt}`)}
		<Avatar
			src={item.src}
			alt={item.alt}
			fallback={item.fallback}
			status={item.status}
			{size}
			class="ring-2 ring-surface"
		/>
	{/each}
	{#if overflowCount > 0}
		<span
			class={cn(
				'relative inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle font-mono font-medium text-foreground ring-2 ring-surface select-none tabular-nums',
				overflowSizeClasses[size]
			)}
			title={`${overflowCount} more`}
		>
			<span aria-hidden="true">+{overflowCount}</span>
			<span class="sr-only">{overflowCount} more</span>
		</span>
	{/if}
</div>
