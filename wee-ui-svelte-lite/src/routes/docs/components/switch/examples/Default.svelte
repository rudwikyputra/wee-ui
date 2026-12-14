<script lang="ts">
	import Switch from '#lib/components/ui/Switch.svelte';

	let checked = $state(false);
</script>

<div class="flex items-center gap-3">
	<Switch aria-label="Airplane mode" bind:checked />
	<span class="text-sm text-muted-foreground">{checked ? 'On' : 'Off'}</span>
</div>
