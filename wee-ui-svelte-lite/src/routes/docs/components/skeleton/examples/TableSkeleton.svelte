<script lang="ts">
	import Skeleton from '#lib/components/ui/Skeleton.svelte';
	import Table from '#lib/components/ui/Table.svelte';

	const rows = [
		{ id: 'row-1', memberWidth: 'w-32', roleWidth: 'w-20', amountWidth: 'w-16' },
		{ id: 'row-2', memberWidth: 'w-40', roleWidth: 'w-16', amountWidth: 'w-20' },
		{ id: 'row-3', memberWidth: 'w-28', roleWidth: 'w-24', amountWidth: 'w-14' }
	];
</script>

<Table class="w-full" caption="Loading invoices">
	{#snippet header()}
		<tr>
			<th scope="col" class="px-4 py-3">Customer</th>
			<th scope="col" class="px-4 py-3">Plan</th>
			<th scope="col" class="px-4 py-3 text-right">Amount</th>
		</tr>
	{/snippet}
	{#each rows as row (row.id)}
		<tr>
			<td class="px-4 py-3">
				<div class="flex items-center gap-2.5">
					<Skeleton variant="circle" width="28px" height="28px" />
					<Skeleton variant="text" class={row.memberWidth} />
				</div>
			</td>
			<td class="px-4 py-3">
				<Skeleton variant="text" class={row.roleWidth} />
			</td>
			<td class="px-4 py-3">
				<Skeleton variant="text" class={`ml-auto ${row.amountWidth}`} />
			</td>
		</tr>
	{/each}
</Table>
