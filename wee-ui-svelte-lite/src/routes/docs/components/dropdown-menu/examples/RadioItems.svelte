<script lang="ts">
	import { ChevronDown } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	let sortBy = $state('updated');

	const sortLabels: Record<string, string> = {
		updated: 'Last updated',
		created: 'Date created',
		amount: 'Amount (high to low)',
		name: 'Name (A-Z)'
	};

	const items = $derived<DropdownMenuEntry[]>([
		{
			type: 'radio-group',
			id: 'sort-order',
			label: 'Sort invoices by',
			value: sortBy,
			items: [
				{ value: 'updated', label: sortLabels.updated },
				{ value: 'created', label: sortLabels.created },
				{ value: 'amount', label: sortLabels.amount },
				{ value: 'name', label: sortLabels.name, disabled: true }
			],
			onValueChange: (value) => (sortBy = value)
		}
	]);
</script>

<div class="flex flex-wrap items-center gap-2">
	<DropdownMenu {items} class="min-w-[210px]">
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>
				Sort by
				<ChevronDown class="h-4 w-4 text-muted-foreground" />
			</Button>
		{/snippet}
	</DropdownMenu>

	<Badge>{sortLabels[sortBy]}</Badge>
</div>
