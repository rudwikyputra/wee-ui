<script lang="ts">
	import { ListFilter } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Popover from '#lib/components/ui/Popover.svelte';

	const statuses = ['Paid', 'Pending', 'Overdue'] as const;

	let selected = $state<string[]>(['Paid', 'Pending']);

	function toggle(status: string) {
		selected = selected.includes(status)
			? selected.filter((s) => s !== status)
			: [...selected, status];
	}
</script>

<div class="flex flex-wrap items-center gap-2">
	<Popover align="start" label="Filter invoices" class="w-56">
		{#snippet trigger({ props })}
			<Button variant="outline" size="sm" {...props}>
				<ListFilter class="h-4 w-4" />Status
			</Button>
		{/snippet}
		<fieldset class="space-y-2">
			<legend class="mb-2 font-medium">Invoice status</legend>
			{#each statuses as status (status)}
				<label class="flex cursor-pointer items-center gap-2 text-muted-foreground">
					<input
						type="checkbox"
						class="h-4 w-4 accent-[var(--primary)]"
						checked={selected.includes(status)}
						onchange={() => toggle(status)}
					/>
					{status}
				</label>
			{/each}
		</fieldset>
	</Popover>
	{#each selected as status (status)}
		<Badge variant="violet">{status}</Badge>
	{/each}
</div>
