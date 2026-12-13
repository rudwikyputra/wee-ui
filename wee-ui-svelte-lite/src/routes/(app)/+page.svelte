<script lang="ts">
	import {
		Building2,
		Calendar,
		Check,
		Copy,
		CreditCard,
		Download,
		FileText,
		Mail,
		Sparkles,
		User
	} from 'lucide-svelte';
	import {
		ActivityTimeline,
		KpiSparkline,
		RecentTransactions,
		RevenueChart,
		type ActivityItem,
		type TransactionRow,
		type TransactionStatus
	} from '#lib/components/blocks/index.ts';
	import {
		Badge,
		Button,
		Dialog,
		Input,
		SlideOverDrawer,
		Tabs,
		type BadgeVariant,
		type TabItem
	} from '#lib/components/ui/index.ts';
	import {
		activityFeed,
		currentUser,
		kpiMetrics,
		recentTransactions,
		revenueSeries
	} from '#lib/data/mock.ts';

	let activities = $state<ActivityItem[]>(activityFeed);
	let selectedTx = $state<TransactionRow | null>(null);
	let drawerOpen = $state(false);

	let reportDialogOpen = $state(false);
	let reportName = $state('Q4 Executive Revenue Summary');
	let reportEmail = $state(currentUser.email);
	let reportFormat = $state('pdf');
	let reportError = $state('');

	let exportDone = $state(false);
	let copiedTxId = $state(false);

	let exportTimer: ReturnType<typeof setTimeout> | undefined;
	let copyTimer: ReturnType<typeof setTimeout> | undefined;

	const reportFormatTabs: TabItem[] = [
		{ value: 'pdf', label: 'PDF Report' },
		{ value: 'csv', label: 'CSV Ledger' },
		{ value: 'json', label: 'JSON Snapshot' }
	];

	const statusBadgeMap: Record<TransactionStatus, { label: string; variant: BadgeVariant }> = {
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

	function exportTransactionsCsv() {
		if (typeof window === 'undefined') return;

		const headers = [
			'Invoice ID',
			'Customer',
			'Email',
			'Company',
			'Plan',
			'Amount',
			'Status',
			'Method',
			'Date'
		];
		const rows = recentTransactions.map((tx) =>
			[
				tx.id,
				tx.customer,
				tx.email,
				tx.company,
				tx.plan,
				tx.amount.toFixed(2),
				tx.status,
				tx.method,
				tx.date
			]
				.map((cell) => `"${String(cell).replaceAll('"', '""')}"`)
				.join(',')
		);

		const csv = [headers.join(','), ...rows].join('\n');
		const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
		const url = URL.createObjectURL(blob);
		const link = document.createElement('a');
		link.href = url;
		link.download = 'wee-ui-transactions.csv';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);

		exportDone = true;
		if (exportTimer) clearTimeout(exportTimer);
		exportTimer = setTimeout(() => {
			exportDone = false;
		}, 2500);
	}

	function openReportDialog() {
		reportError = '';
		reportDialogOpen = true;
	}

	function handleCreateReport(event: SubmitEvent) {
		event.preventDefault();
		const trimmedName = reportName.trim();
		const trimmedEmail = reportEmail.trim();

		if (trimmedName.length < 3) {
			reportError = 'Please enter a report name with at least 3 characters.';
			return;
		}
		if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
			reportError = 'Please enter a valid recipient email address.';
			return;
		}

		const nextActivity: ActivityItem = {
			id: `act-${Date.now()}`,
			title: `Generated "${trimmedName}"`,
			description: `Scheduled ${reportFormat.toUpperCase()} export delivered to ${trimmedEmail}.`,
			actor: currentUser.name,
			actorInitials: currentUser.initials,
			timestamp: 'Just now',
			status: 'violet',
			category: 'system',
			meta: reportFormat.toUpperCase()
		};

		activities = [nextActivity, ...activities];
		reportError = '';
		reportDialogOpen = false;
	}

	function handleSelectTransaction(tx: TransactionRow) {
		selectedTx = tx;
		copiedTxId = false;
		drawerOpen = true;
	}

	async function copyTransactionId(id: string) {
		if (typeof navigator !== 'undefined' && navigator.clipboard) {
			try {
				await navigator.clipboard.writeText(id);
			} catch {
				// Ignore clipboard permission errors in restricted contexts
			}
		}
		copiedTxId = true;
		if (copyTimer) clearTimeout(copyTimer);
		copyTimer = setTimeout(() => {
			copiedTxId = false;
		}, 2000);
	}

	$effect(() => {
		if (typeof window === 'undefined') return;

		const onNewReport = () => openReportDialog();
		const onExportCsv = () => exportTransactionsCsv();

		window.addEventListener('wee:new-report', onNewReport);
		window.addEventListener('wee:export-csv', onExportCsv);

		return () => {
			window.removeEventListener('wee:new-report', onNewReport);
			window.removeEventListener('wee:export-csv', onExportCsv);
		};
	});
</script>

<div class="mx-auto max-w-7xl space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex flex-wrap items-center gap-2">
				<h2 class="text-2xl font-bold tracking-tight text-foreground">Overview</h2>
				<Badge variant="violet" dot>Lite</Badge>
				{#if exportDone}
					<Badge variant="mint" dot>CSV downloaded</Badge>
				{/if}
			</div>
			<p class="mt-1 text-sm text-muted-foreground">
				Tiny footprint, big personality — live SaaS telemetry, revenue trajectory, and recent
				ledger.
			</p>
		</div>

		<div class="flex items-center gap-2">
			<Button variant="outline" size="sm" onclick={exportTransactionsCsv}>
				{#if exportDone}
					<Check class="h-3.5 w-3.5 text-pop-mint" />
					Exported
				{:else}
					<Download class="h-3.5 w-3.5" />
					Export CSV
				{/if}
			</Button>
			<Button variant="primary" size="sm" onclick={openReportDialog}>
				<Sparkles class="h-3.5 w-3.5" />
				New Report
			</Button>
		</div>
	</div>

	<section aria-label="Key metrics" class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
		{#each kpiMetrics as metric (metric.id)}
			<KpiSparkline
				label={metric.label}
				value={metric.value}
				delta={metric.delta}
				trend={metric.trend}
				accent={metric.accent}
				badgeVariant={metric.id === 'net-churn' ? 'amber' : undefined}
				subtitle={metric.subtitle}
				data={metric.data}
			/>
		{/each}
	</section>

	<section aria-label="Revenue and activity" class="grid gap-4 xl:grid-cols-12">
		<div class="xl:col-span-8">
			<RevenueChart seriesByRange={revenueSeries} />
		</div>
		<div class="xl:col-span-4">
			<ActivityTimeline items={activities} class="h-full" />
		</div>
	</section>

	<section aria-label="Recent transactions">
		<RecentTransactions transactions={recentTransactions} onSelect={handleSelectTransaction} />
	</section>
</div>

<Dialog
	bind:open={reportDialogOpen}
	title="New Analytics Report"
	description="Generate a snapshot from your current SaaS metrics and log it to workspace activity."
	size="md"
>
	<form id="new-report-form" class="space-y-4" onsubmit={handleCreateReport}>
		<Input
			label="Report Name"
			placeholder="e.g. Q4 Executive Revenue Summary"
			bind:value={reportName}
		>
			{#snippet leading()}
				<FileText class="h-4 w-4" />
			{/snippet}
		</Input>

		<Input
			label="Recipient Email"
			type="email"
			placeholder="team@company.com"
			bind:value={reportEmail}
			hint="Summary export links expire automatically after 7 days."
		>
			{#snippet leading()}
				<Mail class="h-4 w-4" />
			{/snippet}
		</Input>

		<div class="space-y-1.5">
			<span class="block text-xs font-medium text-foreground">Export Format</span>
			<Tabs bind:value={reportFormat} items={reportFormatTabs} size="sm" />
		</div>

		{#if reportError}
			<p class="text-xs font-medium text-pop-coral">{reportError}</p>
		{/if}
	</form>

	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (reportDialogOpen = false)}>Cancel</Button>
		<Button type="submit" form="new-report-form" variant="primary" size="sm">
			<Sparkles class="h-3.5 w-3.5" />
			Generate Report
		</Button>
	{/snippet}
</Dialog>

<SlideOverDrawer
	bind:open={drawerOpen}
	title={selectedTx ? `Invoice ${selectedTx.id}` : 'Transaction Details'}
	description={selectedTx ? `${selectedTx.company} · ${selectedTx.plan}` : undefined}
	side="right"
	size="md"
>
	{#if selectedTx}
		{@const statusMeta = statusBadgeMap[selectedTx.status]}
		<div class="space-y-6">
			<div
				class="flex items-center justify-between rounded-xl border border-border bg-surface-subtle/50 p-4"
			>
				<div>
					<p class="text-xs font-medium text-muted-foreground">Total Amount</p>
					<p class="mt-1 font-mono text-2xl font-bold tracking-tight text-foreground tabular-nums">
						{usdFormatter.format(selectedTx.amount)}
					</p>
				</div>
				<Badge variant={statusMeta.variant} dot>{statusMeta.label}</Badge>
			</div>

			<dl class="divide-y divide-border rounded-xl border border-border bg-surface">
				<div class="flex items-center justify-between gap-4 px-4 py-3">
					<dt class="inline-flex items-center gap-2 text-xs text-muted-foreground">
						<User class="h-3.5 w-3.5" />
						Customer
					</dt>
					<dd class="text-right">
						<p class="text-sm font-medium text-foreground">{selectedTx.customer}</p>
						<p class="text-xs text-muted-foreground">{selectedTx.email}</p>
					</dd>
				</div>

				<div class="flex items-center justify-between gap-4 px-4 py-3">
					<dt class="inline-flex items-center gap-2 text-xs text-muted-foreground">
						<Building2 class="h-3.5 w-3.5" />
						Workspace
					</dt>
					<dd class="flex items-center gap-2 text-sm font-medium text-foreground">
						<span>{selectedTx.company}</span>
						<Badge variant="violet" class="px-2 py-0 text-[10px]">{selectedTx.plan}</Badge>
					</dd>
				</div>

				<div class="flex items-center justify-between gap-4 px-4 py-3">
					<dt class="inline-flex items-center gap-2 text-xs text-muted-foreground">
						<CreditCard class="h-3.5 w-3.5" />
						Payment Method
					</dt>
					<dd class="text-sm font-medium text-foreground">{selectedTx.method}</dd>
				</div>

				<div class="flex items-center justify-between gap-4 px-4 py-3">
					<dt class="inline-flex items-center gap-2 text-xs text-muted-foreground">
						<Calendar class="h-3.5 w-3.5" />
						Timestamp
					</dt>
					<dd class="font-mono text-xs text-foreground tabular-nums">{selectedTx.date}</dd>
				</div>
			</dl>

			<div class="space-y-1.5">
				<p class="text-xs font-medium text-muted-foreground">Billing Notes</p>
				<div
					class="rounded-xl border border-border bg-surface-subtle/50 p-3.5 text-xs leading-relaxed text-foreground"
				>
					{selectedTx.notes}
				</div>
			</div>
		</div>
	{/if}

	{#snippet footer()}
		<div class="flex items-center justify-between gap-2">
			{#if selectedTx}
				{@const txId = selectedTx.id}
				<Button variant="outline" size="sm" onclick={() => copyTransactionId(txId)}>
					{#if copiedTxId}
						<Check class="h-3.5 w-3.5 text-pop-mint" />
						Copied ID
					{:else}
						<Copy class="h-3.5 w-3.5" />
						Copy ID
					{/if}
				</Button>
			{/if}
			<Button variant="primary" size="sm" onclick={() => (drawerOpen = false)}>Close</Button>
		</div>
	{/snippet}
</SlideOverDrawer>
