<script lang="ts" module>
	export type TransactionStatus = 'paid' | 'pending' | 'refunded';

	export type TransactionRow = {
		id: string;
		customer: string;
		email: string;
		company: string;
		plan: string;
		amount: number;
		status: TransactionStatus;
		method: string;
		date: string;
		notes: string;
	};
</script>

<script lang="ts">
	import { ChevronRight, Receipt } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type FilterStatus = 'all' | TransactionStatus;

	type Props = {
		transactions: TransactionRow[];
		onSelect?: (tx: TransactionRow) => void;
		class?: string;
	};

	let { transactions, onSelect, class: className = '' }: Props = $props();

	let activeFilter = $state<FilterStatus>('all');

	const filters: { value: FilterStatus; label: string }[] = [
		{ value: 'all', label: 'All' },
		{ value: 'paid', label: 'Paid' },
		{ value: 'pending', label: 'Pending' },
		{ value: 'refunded', label: 'Refunded' }
	];

	const statusConfig: Record<
		TransactionStatus,
		{ label: string; variant: 'mint' | 'amber' | 'coral' }
	> = {
		paid: { label: 'Paid', variant: 'mint' },
		pending: { label: 'Pending', variant: 'amber' },
		refunded: { label: 'Refunded', variant: 'coral' }
	};

	const usdFormatter = new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});

	const filteredTransactions = $derived(
		activeFilter === 'all' ? transactions : transactions.filter((tx) => tx.status === activeFilter)
	);

	function formatAmount(amount: number): string {
		return usdFormatter.format(amount);
	}

	function handleRowKeydown(event: KeyboardEvent, tx: TransactionRow) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onSelect?.(tx);
		}
	}
</script>

<Card padding="none" class={cn('overflow-hidden', className)}>
	<div
		class="flex flex-col gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
	>
		<div class="flex items-center gap-2.5">
			<span
				class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-muted-foreground"
			>
				<Receipt class="h-4 w-4" aria-hidden="true" />
			</span>
			<div class="flex items-center gap-2">
				<h3 class="text-sm font-semibold tracking-tight text-foreground">Recent Transactions</h3>
				<Badge variant="default" class="font-mono text-[11px] tabular-nums">
					{filteredTransactions.length}
				</Badge>
			</div>
		</div>

		<div
			class="inline-flex w-fit items-center gap-1 rounded-lg border border-border bg-surface-subtle p-1"
			role="group"
			aria-label="Filter transactions by status"
		>
			{#each filters as filter (filter.value)}
				{@const isActive = activeFilter === filter.value}
				<button
					type="button"
					onclick={() => (activeFilter = filter.value)}
					aria-pressed={isActive}
					class={cn(
						'cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
						isActive
							? 'border border-border bg-surface text-foreground'
							: 'border border-transparent text-muted-foreground hover:text-foreground'
					)}
				>
					{filter.label}
				</button>
			{/each}
		</div>
	</div>

	{#if filteredTransactions.length === 0}
		<div class="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
			<div
				class="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-subtle text-muted-foreground"
			>
				<Receipt class="h-4 w-4" aria-hidden="true" />
			</div>
			<p class="text-sm font-medium text-foreground">No transactions found</p>
			<p class="max-w-xs text-xs text-muted-foreground">
				There are no {activeFilter === 'all' ? '' : `${activeFilter} `}transactions matching this
				view right now.
			</p>
			{#if activeFilter !== 'all'}
				<button
					type="button"
					onclick={() => (activeFilter = 'all')}
					class="mt-1 cursor-pointer rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-all duration-150 hover:bg-surface-subtle active:scale-[0.98]"
				>
					Reset filter
				</button>
			{/if}
		</div>
	{:else}
		<div class="overflow-x-auto">
			<table class="w-full border-collapse text-left">
				<thead>
					<tr
						class="border-b border-border bg-surface-subtle/50 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
					>
						<th scope="col" class="px-5 py-3 whitespace-nowrap">Invoice ID</th>
						<th scope="col" class="px-4 py-3 whitespace-nowrap">Customer</th>
						<th scope="col" class="px-4 py-3 whitespace-nowrap">Plan</th>
						<th scope="col" class="px-4 py-3 whitespace-nowrap">Method</th>
						<th scope="col" class="px-4 py-3 whitespace-nowrap">Date</th>
						<th scope="col" class="px-4 py-3 text-right whitespace-nowrap">Amount</th>
						<th scope="col" class="px-4 py-3 whitespace-nowrap">Status</th>
						<th scope="col" class="w-10 px-4 py-3">
							<span class="sr-only">Details</span>
						</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-border">
					{#each filteredTransactions as tx (tx.id)}
						{@const meta = statusConfig[tx.status]}
						<tr
							onclick={() => onSelect?.(tx)}
							onkeydown={(event) => handleRowKeydown(event, tx)}
							role="button"
							tabindex={0}
							class="group cursor-pointer transition-colors hover:bg-surface-subtle/60 focus-visible:bg-surface-subtle/60 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none focus-visible:ring-inset"
						>
							<td class="px-5 py-3.5 whitespace-nowrap">
								<span class="font-mono text-xs font-medium text-foreground tabular-nums">
									{tx.id}
								</span>
							</td>
							<td class="px-4 py-3.5 whitespace-nowrap">
								<div class="flex flex-col">
									<span class="text-sm font-medium text-foreground">{tx.customer}</span>
									<span class="text-xs text-muted-foreground">{tx.company}</span>
								</div>
							</td>
							<td class="px-4 py-3.5 whitespace-nowrap">
								<span class="text-xs font-medium text-foreground">{tx.plan}</span>
							</td>
							<td class="px-4 py-3.5 whitespace-nowrap">
								<span class="text-xs text-muted-foreground">{tx.method}</span>
							</td>
							<td class="px-4 py-3.5 whitespace-nowrap">
								<span class="font-mono text-xs text-muted-foreground tabular-nums">
									{tx.date}
								</span>
							</td>
							<td class="px-4 py-3.5 text-right whitespace-nowrap">
								<span class="font-mono text-xs font-semibold text-foreground tabular-nums">
									{formatAmount(tx.amount)}
								</span>
							</td>
							<td class="px-4 py-3.5 whitespace-nowrap">
								<Badge variant={meta.variant} dot>{meta.label}</Badge>
							</td>
							<td class="px-4 py-3.5 text-right whitespace-nowrap">
								<ChevronRight
									class="ml-auto h-4 w-4 text-muted-foreground/60 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
									aria-hidden="true"
								/>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</Card>
