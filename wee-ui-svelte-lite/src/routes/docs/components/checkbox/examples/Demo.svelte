<script lang="ts">
	import Checkbox from '#lib/components/ui/Checkbox.svelte';

	let accepted = $state(true);
</script>

<Checkbox bind:checked={accepted} label="Accept terms and conditions" />
