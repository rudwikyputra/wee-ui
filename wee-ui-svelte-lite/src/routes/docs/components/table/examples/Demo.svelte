<script lang="ts">
	import Table from '#lib/components/ui/Table.svelte';

	const invoices = [
		{ id: 'INV-001', customer: 'Rina Halim', amount: '$250.00' },
		{ id: 'INV-002', customer: 'Bayu Pratama', amount: '$150.00' },
		{ id: 'INV-003', customer: 'Sari Dewi', amount: '$350.00' }
	];
</script>

<Table class="w-full" caption="Recent invoices">
	{#snippet header()}
		<tr>
			<th scope="col" class="px-4 py-3">Invoice</th>
			<th scope="col" class="px-4 py-3">Customer</th>
			<th scope="col" class="px-4 py-3 text-right">Amount</th>
		</tr>
	{/snippet}
	{#each invoices as invoice (invoice.id)}
		<tr>
			<td class="px-4 py-3 font-mono text-xs">{invoice.id}</td>
			<td class="px-4 py-3">{invoice.customer}</td>
			<td class="px-4 py-3 text-right tabular-nums">{invoice.amount}</td>
		</tr>
	{/each}
</Table>
