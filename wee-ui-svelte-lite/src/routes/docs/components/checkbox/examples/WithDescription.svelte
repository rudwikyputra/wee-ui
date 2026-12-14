<script lang="ts">
	import Checkbox from '#lib/components/ui/Checkbox.svelte';

	let marketing = $state(false);
	let security = $state(true);
</script>

<div class="w-full max-w-sm space-y-4">
	<Checkbox
		bind:checked={marketing}
		label="Product updates"
		description="Receive monthly changelogs and new component releases."
	/>
	<Checkbox
		bind:checked={security}
		label="Security alerts"
		description="Get notified when a new device signs in to your account."
	/>
</div>
