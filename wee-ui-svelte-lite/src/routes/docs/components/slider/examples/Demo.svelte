<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';

	let volume = $state(65);
</script>

<Slider
	label="Master volume"
	bind:value={volume}
	showValue
	formatValue={(v) => `${v}%`}
	class="w-full max-w-sm"
/>
