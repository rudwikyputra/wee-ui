<script lang="ts" module>
	export type ActivityStatus = 'violet' | 'mint' | 'amber' | 'coral' | 'sky';
	export type ActivityCategory = 'billing' | 'system' | 'team';
	export type ActivityItem = {
		id: string;
		title: string;
		description: string;
		actor: string;
		actorInitials: string;
		timestamp: string;
		status: ActivityStatus;
		category: ActivityCategory;
		meta?: string;
	};
</script>

<script lang="ts">
	import { Clock } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		items: ActivityItem[];
		title?: string;
		class?: string;
	};

	let { items, title = 'Recent Activity', class: className = '' }: Props = $props();

	let activeFilter = $state<'all' | ActivityCategory>('all');

	const filteredItems = $derived(
		activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter)
	);

	const filterOptions: { value: 'all' | ActivityCategory; label: string }[] = [
		{ value: 'all', label: 'All' },
		{ value: 'billing', label: 'Billing' },
		{ value: 'team', label: 'Team' },
		{ value: 'system', label: 'System' }
	];

	const statusDotClasses: Record<ActivityStatus, string> = {
		violet: 'bg-primary',
		mint: 'bg-pop-mint',
		amber: 'bg-pop-amber',
		coral: 'bg-pop-coral',
		sky: 'bg-pop-sky'
	};
</script>

<Card class={cn('flex flex-col', className)}>
	<div class="mb-5 flex flex-col gap-3">
		<div class="flex items-center justify-between gap-2">
			<div class="flex items-center gap-2">
				<h3 class="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
				<Badge variant="default" class="px-2 py-0 font-mono text-[11px] tabular-nums">
					{filteredItems.length}
				</Badge>
			</div>
		</div>

		<div
			class="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-surface-subtle/70 p-1"
			role="group"
			aria-label="Filter activity by category"
		>
			{#each filterOptions as option (option.value)}
				{@const isActive = activeFilter === option.value}
				<button
					type="button"
					onclick={() => (activeFilter = option.value)}
					aria-pressed={isActive}
					class={cn(
						'cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
						isActive
							? 'border border-border bg-surface text-foreground'
							: 'border border-transparent text-muted-foreground hover:text-foreground'
					)}
				>
					{option.label}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredItems.length > 0}
		<ol class="relative">
			{#each filteredItems as item, index (item.id)}
				{@const isLast = index === filteredItems.length - 1}
				<li class={cn('relative pl-6', !isLast && 'pb-6')}>
					{#if !isLast}
						<span class="absolute top-3 -bottom-3 left-[5.5px] w-px bg-border" aria-hidden="true"
						></span>
					{/if}
					<span
						class={cn(
							'absolute top-1.5 left-0 z-10 h-3 w-3 rounded-full ring-4 ring-surface',
							statusDotClasses[item.status]
						)}
						aria-hidden="true"
					></span>

					<div class="min-w-0">
						<div class="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
							<div class="flex flex-wrap items-center gap-2">
								<p class="text-sm font-medium text-foreground">{item.title}</p>
								{#if item.meta}
									<Badge variant={item.status} class="px-2 py-0 font-mono text-[11px] tabular-nums">
										{item.meta}
									</Badge>
								{/if}
							</div>
							<time class="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
								{item.timestamp}
							</time>
						</div>

						<p class="mt-1 text-xs leading-relaxed text-muted-foreground">
							{item.description}
						</p>

						<div class="mt-2 flex items-center gap-2">
							<span
								class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface-subtle font-mono text-[10px] font-semibold text-foreground"
								aria-hidden="true"
							>
								{item.actorInitials}
							</span>
							<span class="text-xs text-muted-foreground">{item.actor}</span>
							<span class="text-border" aria-hidden="true">&middot;</span>
							<span class="text-[11px] font-medium text-muted-foreground/80 capitalize">
								{item.category}
							</span>
						</div>
					</div>
				</li>
			{/each}
		</ol>
	{:else}
		<div
			class="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface-subtle/40 px-4 py-10 text-center"
		>
			<div
				class="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground"
			>
				<Clock class="h-4 w-4" />
			</div>
			<p class="text-sm font-medium text-foreground">No activity yet</p>
			<p class="mt-1 text-xs text-muted-foreground">
				{#if activeFilter === 'all'}
					Recent events from your workspace will show up right here.
				{:else}
					No {activeFilter} activity matches this filter.
				{/if}
			</p>
			{#if activeFilter !== 'all'}
				<button
					type="button"
					onclick={() => (activeFilter = 'all')}
					class="mt-3 cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-150 hover:border-primary/40 hover:bg-surface-subtle active:scale-[0.98]"
				>
					Show all activity
				</button>
			{/if}
		</div>
	{/if}
</Card>
