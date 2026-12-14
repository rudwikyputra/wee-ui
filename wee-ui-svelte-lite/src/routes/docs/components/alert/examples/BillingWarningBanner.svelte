<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';

	let bannerOpen = $state(true);
	let cardUpdated = $state(false);

	function updatePaymentMethod() {
		cardUpdated = true;
		bannerOpen = false;
	}

	function resetDemo() {
		cardUpdated = false;
		bannerOpen = true;
	}
</script>

<Card class="w-full max-w-xl space-y-4">
	<div class="flex flex-wrap items-start justify-between gap-3">
		<div>
			<div class="flex items-center gap-2">
				<h4 class="text-sm font-semibold text-foreground">Pro workspace</h4>
				<Badge variant={cardUpdated ? 'mint' : 'amber'} dot>
					{cardUpdated ? 'Active' : 'Action needed'}
				</Badge>
			</div>
			<p class="mt-1 text-xs text-muted-foreground">
				Next invoice <span class="font-mono tabular-nums">#INV-2048</span> ·
				<span class="font-mono tabular-nums">$49.00</span> on Jan 1
			</p>
		</div>
		<Button variant="outline" size="sm" onclick={resetDemo} disabled={!cardUpdated && bannerOpen}>
			Reset
		</Button>
	</div>

	<Alert variant="warning" title="Card expiring soon" dismissible bind:open={bannerOpen}>
		Your Visa ending in <span class="font-mono tabular-nums">4242</span> expires in
		<span class="font-mono tabular-nums">12/26</span>. Update your payment method to prevent renewal
		interruption.
		{#snippet action()}
			<Button size="sm" onclick={updatePaymentMethod}>Update payment method</Button>
			<Button variant="outline" size="sm" onclick={() => (bannerOpen = false)}>
				Remind me later
			</Button>
		{/snippet}
	</Alert>

	{#if cardUpdated}
		<Alert variant="success" title="Payment method updated">
			Upcoming renewals will charge your Visa ending in
			<span class="font-mono tabular-nums">8819</span>.
		</Alert>
	{/if}

	<div class="grid grid-cols-3 gap-3 border-t border-border pt-4 text-xs">
		<div>
			<p class="text-muted-foreground">Seats</p>
			<p class="mt-0.5 font-mono font-medium text-foreground tabular-nums">14 / 20</p>
		</div>
		<div>
			<p class="text-muted-foreground">Storage</p>
			<p class="mt-0.5 font-mono font-medium text-foreground tabular-nums">7.4 / 10 GB</p>
		</div>
		<div>
			<p class="text-muted-foreground">API calls</p>
			<p class="mt-0.5 font-mono font-medium text-foreground tabular-nums">412k / 1M</p>
		</div>
	</div>
</Card>
