<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';

	const items: AccordionItem[] = [
		{ value: 'a', title: 'Shipping', content: 'Orders leave the warehouse within two days.' },
		{ value: 'b', title: 'Returns', content: 'Send items back within 30 days for a refund.' },
		{ value: 'c', title: 'Warranty', content: 'Every product has a one-year warranty.' }
	];

	let value = $state<string | string[]>(['a', 'b']);
</script>

<div class="w-full max-w-md space-y-3">
	<Accordion {items} type="multiple" bind:value />
	<p class="font-mono text-xs text-muted-foreground tabular-nums">
		Open: {Array.isArray(value) ? value.join(', ') || 'none' : value}
	</p>
</div>
