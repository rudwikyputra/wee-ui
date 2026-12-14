<script lang="ts">
	import StatusDot from '#lib/components/ui/StatusDot.svelte';
</script>

<div class="flex flex-wrap items-center gap-6">
	<StatusDot variant="success" pulse label="Live stream" />
	<StatusDot variant="info" pulse label="Deploying" />
	<StatusDot variant="danger" pulse label="Incident active" />
</div>
