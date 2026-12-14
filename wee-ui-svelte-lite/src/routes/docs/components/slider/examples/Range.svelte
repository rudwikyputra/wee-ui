<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';

	let budget = $state([250, 750]);
</script>

<Slider
	type="multiple"
	label="Monthly budget"
	min={0}
	max={1000}
	step={50}
	bind:value={budget}
	showValue
	formatValue={(v) => `$${v}`}
	class="w-full max-w-sm"
/>
