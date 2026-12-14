<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let status = $state('');
</script>

<div class="w-full max-w-lg space-y-3">
	<Alert variant="warning" title="Approaching storage limit">
		You've used <span class="font-mono tabular-nums">92%</span> of your workspace quota. Archive old
		artifacts or upgrade your plan to avoid upload errors.
		{#snippet action()}
			<Button size="sm" onclick={() => (status = 'Opening plan upgrade...')}>Upgrade plan</Button>
			<Button variant="outline" size="sm" onclick={() => (status = 'Opening storage usage...')}>
				View usage
			</Button>
		{/snippet}
	</Alert>

	{#if status}
		<p class="text-xs text-muted-foreground">{status}</p>
	{/if}
</div>
