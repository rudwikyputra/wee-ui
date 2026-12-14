<script lang="ts">
	import StatusDot from '#lib/components/ui/StatusDot.svelte';
</script>

<div class="flex flex-wrap items-center gap-6">
	<StatusDot variant="success" label="Online" />
	<StatusDot variant="warning" label="Degraded" />
	<StatusDot variant="danger" label="Offline" />
	<StatusDot variant="info" label="Syncing" />
	<StatusDot variant="neutral" label="Archived" />
</div>
