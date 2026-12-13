<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import SlideOverDrawer from '#lib/components/ui/SlideOverDrawer.svelte';

	let open = $state(false);
</script>

<Button variant="outline" onclick={() => (open = true)}>View order #1042</Button>

<SlideOverDrawer bind:open title="Order #1042" description="Placed today at 09:24.">
	<dl class="space-y-3 text-sm">
		<div class="flex justify-between">
			<dt class="text-muted-foreground">Customer</dt>
			<dd>Rina Halim</dd>
		</div>
		<div class="flex justify-between">
			<dt class="text-muted-foreground">Total</dt>
			<dd class="font-medium">$128.00</dd>
		</div>
		<div class="flex justify-between">
			<dt class="text-muted-foreground">Status</dt>
			<dd><Badge variant="amber" dot>Packing</Badge></dd>
		</div>
	</dl>
</SlideOverDrawer>
