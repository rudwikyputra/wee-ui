<script lang="ts">
	import Table from '#lib/components/ui/Table.svelte';
</script>

<Table class="w-full" caption="Payouts">
	{#snippet header()}
		<tr>
			<th scope="col" class="px-4 py-3">Date</th>
			<th scope="col" class="px-4 py-3">Account</th>
			<th scope="col" class="px-4 py-3 text-right">Amount</th>
		</tr>
	{/snippet}
	<tr>
		<td colspan="3" class="px-4 py-10 text-center text-sm text-muted-foreground">
			No payouts yet. They show up here after your first sale.
		</td>
	</tr>
</Table>
