<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	const items: AccordionItem[] = [
		{ value: 'billing', title: 'When am I billed?' },
		{ value: 'seats', title: 'How do seats work?' },
		{ value: 'cancel', title: 'Can I cancel any time?' }
	];
</script>

<div class="w-full max-w-lg space-y-4">
	<div class="flex items-center gap-2">
		<h3 class="text-sm font-semibold text-foreground">Billing FAQ</h3>
		<Badge variant="sky">Updated</Badge>
	</div>
	<Accordion {items} value="billing">
		{#snippet content(item)}
			{#if item.value === 'billing'}
				<p>
					On the 1st of each month. Your next invoice is
					<span class="font-mono text-foreground tabular-nums">$48.00</span>.
				</p>
			{:else if item.value === 'seats'}
				<p>Each person you invite takes one seat. Remove people to free a seat.</p>
			{:else}
				<div class="space-y-3">
					<p>Yes. You keep access until the end of the period you paid for.</p>
					<Button variant="outline" size="sm">Manage plan</Button>
				</div>
			{/if}
		{/snippet}
	</Accordion>
</div>
