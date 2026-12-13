<script lang="ts">
	import Table from '#lib/components/ui/Table.svelte';
	import type { ApiRow, ComponentMeta } from '../types.ts';

	let { meta }: { meta: ComponentMeta } = $props();

	const sections = $derived(
		[
			{ id: 'api-props', title: 'Props', rows: meta.props, showDefault: true },
			{ id: 'api-snippets', title: 'Snippets', rows: meta.snippets ?? [], showDefault: false },
			{ id: 'api-events', title: 'Events', rows: meta.events ?? [], showDefault: false },
			{
				id: 'api-data-attributes',
				title: 'Data attributes',
				rows: meta.dataAttributes ?? [],
				showDefault: false
			}
		].filter((section) => section.rows.length > 0)
	);
</script>

{#snippet rowsTable(rows: ApiRow[], showDefault: boolean, caption: string)}
	<Table {caption}>
		{#snippet header()}
			<tr>
				<th scope="col" class="px-4 py-2.5 font-medium">Name</th>
				<th scope="col" class="px-4 py-2.5 font-medium">Type</th>
				{#if showDefault}
					<th scope="col" class="px-4 py-2.5 font-medium">Default</th>
				{/if}
				<th scope="col" class="px-4 py-2.5 font-medium">Description</th>
			</tr>
		{/snippet}
		{#each rows as row (row.name)}
			<tr class="align-top">
				<td class="px-4 py-3 font-mono text-xs whitespace-nowrap text-foreground">
					{row.name}{#if row.required}<span class="text-pop-coral" title="Required">*</span>{/if}
				</td>
				<td class="px-4 py-3 font-mono text-xs text-primary">{row.type}</td>
				{#if showDefault}
					<td class="px-4 py-3 font-mono text-xs whitespace-nowrap text-muted-foreground">
						{row.default ?? '—'}
					</td>
				{/if}
				<td class="min-w-56 px-4 py-3 text-sm text-muted-foreground">{row.description}</td>
			</tr>
		{/each}
	</Table>
{/snippet}

<div class="not-prose space-y-6">
	{#each sections as section (section.id)}
		<div class="space-y-3">
			<h3 id={section.id} class="scroll-mt-20 text-base font-semibold tracking-tight">
				{section.title}
			</h3>
			{@render rowsTable(section.rows, section.showDefault, `${meta.title} ${section.title}`)}
		</div>
	{/each}
</div>
