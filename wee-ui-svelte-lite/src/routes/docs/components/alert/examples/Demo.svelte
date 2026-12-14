<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
</script>

<Alert class="max-w-lg" title="Scheduled maintenance">
	API writes will pause for about <span class="font-mono tabular-nums">5</span> minutes on Sunday at
	<span class="font-mono tabular-nums">02:00 UTC</span> while we upgrade the primary cluster.
</Alert>
