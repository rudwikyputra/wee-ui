<script lang="ts">
	import Collapsible from '#lib/components/ui/Collapsible.svelte';
</script>

<Collapsible icon class="max-w-md">
	{#snippet trigger({ open })}
		<span>{open ? 'Hide' : 'Show'} advanced settings</span>
	{/snippet}
	<p class="text-sm text-muted-foreground">Webhooks, API keys and audit logs.</p>
</Collapsible>
