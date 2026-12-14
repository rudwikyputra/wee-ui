<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
</script>

<div class="w-full max-w-lg space-y-3">
	<Alert variant="success" title="Deployment complete">
		Production build <span class="font-mono tabular-nums">#482</span> is now live across all edge regions.
	</Alert>
	<Alert variant="danger" title="Payment failed">
		Your card ending in <span class="font-mono tabular-nums">4242</span> was declined. Update your billing
		details to avoid service interruption.
	</Alert>
</div>
