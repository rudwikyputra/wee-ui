<script lang="ts">
	import Switch from '#lib/components/ui/Switch.svelte';

	let marketing = $state(true);
	let security = $state(true);
</script>

<div class="w-full max-w-sm space-y-4">
	<Switch label="Marketing emails" bind:checked={marketing} />
	<Switch
		label="Security alerts"
		description="Get notified immediately about new sign-ins and API key changes."
		bind:checked={security}
	/>
</div>
