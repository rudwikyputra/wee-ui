<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type TimelineIcon =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type TimelineStatus = 'default' | 'violet' | 'mint' | 'amber' | 'coral' | 'sky';

	export type TimelineItem = {
		id: string;
		title: string;
		description?: string;
		timestamp?: string;
		status?: TimelineStatus;
		badge?: string;
		icon?: TimelineIcon;
		meta?: unknown;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLOlAttributes } from 'svelte/elements';
	import Badge, { type BadgeVariant } from './Badge.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = Omit<HTMLOlAttributes, 'class' | 'children'> & {
		items: TimelineItem[];
		/** Custom body for each entry. Replaces the default title, badge, timestamp, description, and footer. */
		item?: Snippet<[TimelineItem, number]>;
		/** Extra content rendered after the description inside the default entry layout. */
		footer?: Snippet<[TimelineItem]>;
		class?: string;
	};

	let { items, item: itemSnippet, footer, class: className = '', ...rest }: Props = $props();

	const hasIcons = $derived(items.some((entry) => Boolean(entry.icon)));

	const dotClasses: Record<TimelineStatus, string> = {
		default: 'bg-border',
		violet: 'bg-primary',
		mint: 'bg-pop-mint',
		amber: 'bg-pop-amber',
		coral: 'bg-pop-coral',
		sky: 'bg-pop-sky'
	};

	const iconContainerClasses: Record<TimelineStatus, string> = {
		default: 'border-border text-muted-foreground',
		violet: 'border-primary/30 text-primary',
		mint: 'border-pop-mint/30 text-pop-mint',
		amber: 'border-pop-amber/30 text-pop-amber',
		coral: 'border-pop-coral/30 text-pop-coral',
		sky: 'border-pop-sky/30 text-pop-sky'
	};

	const iconTintClasses: Record<TimelineStatus, string> = {
		default: 'bg-surface-subtle/70',
		violet: 'bg-primary/12',
		mint: 'bg-pop-mint/12',
		amber: 'bg-pop-amber/12',
		coral: 'bg-pop-coral/12',
		sky: 'bg-pop-sky/12'
	};

	function getBadgeVariant(status?: TimelineStatus): BadgeVariant {
		switch (status) {
			case 'violet':
			case 'mint':
			case 'amber':
			case 'coral':
			case 'sky':
				return status;
			default:
				return 'default';
		}
	}
</script>

<ol class={cn('relative', className)} {...rest}>
	{#each items as entry, index (entry.id)}
		{@const isLast = index === items.length - 1}
		{@const status = entry.status ?? 'default'}
		{@const Icon = entry.icon}
		<li data-status={status} class={cn('relative', hasIcons ? 'pl-10' : 'pl-6', !isLast && 'pb-6')}>
			{#if !isLast}
				<span
					class={cn(
						'absolute w-px bg-border',
						hasIcons ? 'top-3.5 -bottom-3.5 left-[13.5px]' : 'top-3 -bottom-3 left-[5.5px]'
					)}
					aria-hidden="true"
				></span>
			{/if}

			{#if Icon}
				<span
					class={cn(
						'absolute top-0 left-0 z-10 flex h-7 w-7 items-center justify-center rounded-full border bg-surface ring-4 ring-surface',
						iconContainerClasses[status]
					)}
					aria-hidden="true"
				>
					<span
						class={cn(
							'flex h-full w-full items-center justify-center rounded-full',
							iconTintClasses[status]
						)}
					>
						<Icon class="h-3.5 w-3.5" />
					</span>
				</span>
			{:else}
				<span
					class={cn(
						'absolute z-10 h-3 w-3 rounded-full ring-4 ring-surface',
						hasIcons ? 'top-2 left-2' : 'top-1.5 left-0',
						dotClasses[status]
					)}
					aria-hidden="true"
				></span>
			{/if}

			<div class={cn('min-w-0', hasIcons && 'min-h-7 pt-1')}>
				{#if itemSnippet}
					{@render itemSnippet(entry, index)}
				{:else}
					<div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
						<div class="flex min-w-0 flex-wrap items-center gap-2">
							<p class="text-sm font-medium text-foreground">{entry.title}</p>
							{#if entry.badge}
								<Badge
									variant={getBadgeVariant(status)}
									class="px-2 py-0 font-mono text-[11px] tabular-nums"
								>
									{entry.badge}
								</Badge>
							{/if}
						</div>
						{#if entry.timestamp}
							<time class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
								{entry.timestamp}
							</time>
						{/if}
					</div>

					{#if entry.description}
						<p class="mt-1 text-xs leading-relaxed text-muted-foreground">
							{entry.description}
						</p>
					{/if}

					{#if footer}
						{@render footer(entry)}
					{/if}
				{/if}
			</div>
		</li>
	{/each}
</ol>
