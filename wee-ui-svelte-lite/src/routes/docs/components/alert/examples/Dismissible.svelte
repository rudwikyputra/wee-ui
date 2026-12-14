<script lang="ts">
	import Alert from '#lib/components/ui/Alert.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let open = $state(true);
	let dismissedCount = $state(0);
</script>

<div class="w-full max-w-lg space-y-3">
	<Alert
		variant="info"
		title="New export formats"
		dismissible
		bind:open
		onDismiss={() => dismissedCount++}
	>
		You can now export monthly invoices as CSV or Parquet directly from the billing tab.
	</Alert>

	<div class="flex items-center justify-between gap-3">
		<span class="text-xs text-muted-foreground">
			{#if open}
				Click the close icon to dismiss this alert.
			{:else}
				Dismissed <span class="font-mono tabular-nums">{dismissedCount}</span>
				{dismissedCount === 1 ? 'time' : 'times'}.
			{/if}
		</span>
		<Button variant="outline" size="sm" disabled={open} onclick={() => (open = true)}>Reset</Button>
	</div>
</div>
