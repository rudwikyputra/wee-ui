<script lang="ts">
	import { Copy, Download, Ellipsis, Eye, FileText, Share2, Trash2 } from 'lucide-svelte';
	import Badge, { type BadgeVariant } from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';
	import Table from '#lib/components/ui/Table.svelte';

	type Invoice = {
		id: string;
		customer: string;
		amount: string;
		status: 'Paid' | 'Pending' | 'Overdue';
	};

	const invoices: Invoice[] = [
		{ id: 'INV-2041', customer: 'Kopi Kenangan Studio', amount: '$420.00', status: 'Paid' },
		{ id: 'INV-2042', customer: 'Sinar Jaya Design', amount: '$185.00', status: 'Pending' },
		{ id: 'INV-2043', customer: 'Nusa Cloud Labs', amount: '$960.00', status: 'Overdue' }
	];

	const statusVariant: Record<Invoice['status'], BadgeVariant> = {
		Paid: 'mint',
		Pending: 'amber',
		Overdue: 'coral'
	};

	let notice = $state('');

	function rowItems(invoice: Invoice): DropdownMenuEntry[] {
		return [
			{
				type: 'group',
				heading: invoice.id,
				items: [
					{
						label: 'View invoice',
						icon: Eye,
						onSelect: () => (notice = `Opened ${invoice.id}`)
					},
					{
						label: 'Copy ID',
						icon: Copy,
						shortcut: ['⌘', 'C'],
						onSelect: () => (notice = `Copied ${invoice.id}`)
					},
					{
						type: 'sub',
						label: 'Export',
						icon: Share2,
						items: [
							{
								label: 'Download PDF',
								icon: Download,
								onSelect: () => (notice = `Exported ${invoice.id} as PDF`)
							},
							{
								label: 'CSV summary',
								icon: FileText,
								onSelect: () => (notice = `Exported ${invoice.id} as CSV`)
							}
						]
					}
				]
			},
			{ type: 'separator' },
			{
				label: 'Void invoice',
				icon: Trash2,
				destructive: true,
				disabled: invoice.status === 'Paid',
				onSelect: () => (notice = `Voided ${invoice.id}`)
			}
		];
	}
</script>

<div class="w-full space-y-3">
	<Table caption="Recent invoices">
		{#snippet header()}
			<tr>
				<th scope="col" class="px-4 py-2.5 font-medium">Invoice</th>
				<th scope="col" class="px-4 py-2.5 font-medium">Customer</th>
				<th scope="col" class="px-4 py-2.5 font-medium">Status</th>
				<th scope="col" class="px-4 py-2.5 text-right font-medium">Amount</th>
				<th scope="col" class="w-12 px-4 py-2.5 text-right font-medium">
					<span class="sr-only">Actions</span>
				</th>
			</tr>
		{/snippet}
		{#each invoices as invoice (invoice.id)}
			<tr>
				<td class="px-4 py-3 font-mono text-xs tabular-nums">{invoice.id}</td>
				<td class="px-4 py-3">{invoice.customer}</td>
				<td class="px-4 py-3">
					<Badge variant={statusVariant[invoice.status]} dot>{invoice.status}</Badge>
				</td>
				<td class="px-4 py-3 text-right font-mono text-xs tabular-nums">{invoice.amount}</td>
				<td class="px-4 py-3 text-right">
					<DropdownMenu items={rowItems(invoice)} align="end">
						{#snippet trigger({ props })}
							<Button
								variant="ghost"
								size="icon"
								aria-label={`Actions for ${invoice.id}`}
								{...props}
							>
								<Ellipsis class="h-4 w-4" />
							</Button>
						{/snippet}
					</DropdownMenu>
				</td>
			</tr>
		{/each}
	</Table>

	{#if notice}
		<p class="text-xs text-muted-foreground">{notice}</p>
	{/if}
</div>
