<script lang="ts">
	import Progress from '#lib/components/ui/Progress.svelte';
</script>

<div class="w-full max-w-sm space-y-4">
	<Progress indeterminate label="Waiting for worker" />
	<Progress value={null} color="sky" aria-label="Checking for updates" />
</div>
