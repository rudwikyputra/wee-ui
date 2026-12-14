<script lang="ts">
	import Badge, { type BadgeVariant } from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Pagination from '#lib/components/ui/Pagination.svelte';
	import Table from '#lib/components/ui/Table.svelte';

	type InvoiceStatus = 'Paid' | 'Pending' | 'Overdue';

	type Invoice = {
		id: string;
		customer: string;
		date: string;
		status: InvoiceStatus;
		amount: string;
	};

	const invoices: Invoice[] = [
		{
			id: 'INV-101',
			customer: 'Rina Halim',
			date: '2026-12-01',
			status: 'Paid',
			amount: '$420.00'
		},
		{
			id: 'INV-102',
			customer: 'Bayu Pratama',
			date: '2026-12-02',
			status: 'Pending',
			amount: '$185.00'
		},
		{ id: 'INV-103', customer: 'Sari Dewi', date: '2026-12-03', status: 'Paid', amount: '$640.00' },
		{
			id: 'INV-104',
			customer: 'Dimas Putra',
			date: '2026-12-04',
			status: 'Overdue',
			amount: '$290.00'
		},
		{
			id: 'INV-105',
			customer: 'Nadia Kusuma',
			date: '2026-12-05',
			status: 'Paid',
			amount: '$510.00'
		},
		{
			id: 'INV-106',
			customer: 'Adi Wijaya',
			date: '2026-12-06',
			status: 'Pending',
			amount: '$125.00'
		},
		{
			id: 'INV-107',
			customer: 'Maya Lestari',
			date: '2026-12-07',
			status: 'Paid',
			amount: '$780.00'
		},
		{
			id: 'INV-108',
			customer: 'Fajar Nugroho',
			date: '2026-12-08',
			status: 'Paid',
			amount: '$340.00'
		},
		{
			id: 'INV-109',
			customer: 'Tania Santoso',
			date: '2026-12-09',
			status: 'Overdue',
			amount: '$210.00'
		},
		{
			id: 'INV-110',
			customer: 'Reza Mahendra',
			date: '2026-12-10',
			status: 'Paid',
			amount: '$560.00'
		},
		{
			id: 'INV-111',
			customer: 'Clara Tan',
			date: '2026-12-11',
			status: 'Pending',
			amount: '$315.00'
		},
		{
			id: 'INV-112',
			customer: 'Hendra Gunawan',
			date: '2026-12-12',
			status: 'Paid',
			amount: '$890.00'
		},
		{
			id: 'INV-113',
			customer: 'Putri Anggraini',
			date: '2026-12-13',
			status: 'Paid',
			amount: '$145.00'
		},
		{
			id: 'INV-114',
			customer: 'Yoga Saputra',
			date: '2026-12-14',
			status: 'Pending',
			amount: '$470.00'
		}
	];

	const statusVariant: Record<InvoiceStatus, BadgeVariant> = {
		Paid: 'mint',
		Pending: 'amber',
		Overdue: 'coral'
	};

	const perPage = 5;
	let page = $state(1);

	const visibleInvoices = $derived(invoices.slice((page - 1) * perPage, page * perPage));
</script>

<Card padding="none" class="w-full overflow-hidden">
	<div class="flex flex-wrap items-center justify-between gap-2 px-5 py-4">
		<div>
			<h4 class="text-sm font-semibold text-foreground">Invoices</h4>
			<p class="text-xs text-muted-foreground">Monthly customer billing statements.</p>
		</div>
		<Badge variant="violet" class="font-mono tabular-nums">{invoices.length} total</Badge>
	</div>

	<Table class="rounded-none border-x-0" caption="Customer invoices">
		{#snippet header()}
			<tr>
				<th scope="col" class="px-5 py-3">Invoice</th>
				<th scope="col" class="px-5 py-3">Customer</th>
				<th scope="col" class="px-5 py-3">Status</th>
				<th scope="col" class="px-5 py-3 text-right">Amount</th>
			</tr>
		{/snippet}
		{#each visibleInvoices as invoice (invoice.id)}
			<tr class="transition-colors hover:bg-surface-subtle/50">
				<td class="px-5 py-3 font-mono text-xs text-foreground tabular-nums">{invoice.id}</td>
				<td class="px-5 py-3">
					<p class="font-medium text-foreground">{invoice.customer}</p>
					<p class="font-mono text-xs text-muted-foreground tabular-nums">{invoice.date}</p>
				</td>
				<td class="px-5 py-3">
					<Badge variant={statusVariant[invoice.status]} dot>{invoice.status}</Badge>
				</td>
				<td class="px-5 py-3 text-right font-mono text-xs text-foreground tabular-nums">
					{invoice.amount}
				</td>
			</tr>
		{/each}
	</Table>

	<div class="px-5 py-3.5">
		<Pagination count={invoices.length} {perPage} bind:page showSummary />
	</div>
</Card>
