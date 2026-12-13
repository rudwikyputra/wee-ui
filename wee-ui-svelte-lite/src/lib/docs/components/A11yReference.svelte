<script lang="ts">
	import Kbd from '#lib/components/ui/Kbd.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import type { ComponentMeta } from '../types.ts';

	let { meta }: { meta: ComponentMeta } = $props();

	const keyboard = $derived(meta.a11y.keyboard ?? []);
	const aria = $derived(meta.a11y.aria ?? []);
</script>

<div class="not-prose space-y-5">
	{#if keyboard.length > 0}
		<Table caption={`${meta.title} keyboard interactions`}>
			{#snippet header()}
				<tr>
					<th scope="col" class="w-48 px-4 py-2.5 font-medium">Key</th>
					<th scope="col" class="px-4 py-2.5 font-medium">What it does</th>
				</tr>
			{/snippet}
			{#each keyboard as row (row.keys.join('+'))}
				<tr class="align-top">
					<td class="px-4 py-3">
						<span class="inline-flex items-center gap-1">
							{#each row.keys as key, index (key)}
								{#if index > 0}<span class="text-xs text-muted-foreground">+</span>{/if}
								<Kbd>{key}</Kbd>
							{/each}
						</span>
					</td>
					<td class="px-4 py-3 text-sm text-muted-foreground">{row.description}</td>
				</tr>
			{/each}
		</Table>
	{/if}

	{#if aria.length > 0}
		<ul class="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground marker:text-border">
			{#each aria as note (note)}
				<li>{note}</li>
			{/each}
		</ul>
	{/if}

	{#if meta.a11y.focus}
		<p class="text-sm text-muted-foreground">{meta.a11y.focus}</p>
	{/if}
</div>
