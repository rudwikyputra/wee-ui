<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';

	let quality = $state(75);
	let windowHours = $state([20, 60]);
</script>

<div class="w-full max-w-sm space-y-6">
	<Slider
		label="Export quality"
		min={0}
		max={100}
		step={25}
		showTicks
		showValue
		formatValue={(v) => `${v}%`}
		bind:value={quality}
	/>
	<Slider
		type="multiple"
		label="Threshold band"
		min={0}
		max={100}
		step={10}
		showTicks
		showValue
		formatValue={(v) => `${v}%`}
		bind:value={windowHours}
	/>
</div>
