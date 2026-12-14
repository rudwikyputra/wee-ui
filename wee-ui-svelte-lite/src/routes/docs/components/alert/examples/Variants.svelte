<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
</script>

<div class="w-full max-w-lg space-y-3">
	<Alert variant="info">A new release is available. Refresh to load the latest changes.</Alert>
	<Alert variant="success">Your workspace settings have been saved.</Alert>
	<Alert variant="warning">Your API token expires in 3 days. Rotate it before expiry.</Alert>
	<Alert variant="danger">
		We couldn't reach the webhook endpoint. Check your URL and try again.
	</Alert>
</div>
