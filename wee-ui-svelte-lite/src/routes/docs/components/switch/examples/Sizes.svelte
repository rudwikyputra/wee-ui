<script lang="ts">
	import Switch from '#lib/components/ui/Switch.svelte';

	let small = $state(true);
	let medium = $state(true);
</script>

<div class="flex flex-wrap items-center gap-6">
	<Switch size="sm" label="Small" bind:checked={small} />
	<Switch size="md" label="Medium" bind:checked={medium} />
</div>
