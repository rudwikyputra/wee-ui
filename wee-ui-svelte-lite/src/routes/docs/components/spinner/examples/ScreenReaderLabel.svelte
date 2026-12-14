<script lang="ts">
	import Spinner from '#lib/components/ui/Spinner.svelte';
</script>

<div class="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
	<div class="flex items-center gap-2.5">
		<Spinner label="Checking deployment status" class="text-primary" />
		<span class="text-xs text-muted-foreground">SR-only label</span>
	</div>

	<Spinner showLabel label="Fetching invoices..." />

	<Spinner size="sm" showLabel label="Refreshing feed" class="text-muted-foreground" />
</div>
