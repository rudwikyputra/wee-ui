<script lang="ts">
	import Switch from '#lib/components/ui/Switch.svelte';

	let enabled = $state(true);
</script>

<Switch label="Email notifications" bind:checked={enabled} />
