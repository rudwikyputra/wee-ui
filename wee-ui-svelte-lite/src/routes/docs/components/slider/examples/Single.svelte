<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';

	let fontSize = $state(16);
	let brightness = $state(80);
</script>

<div class="w-full max-w-sm space-y-5">
	<Slider
		label="Editor font size"
		min={12}
		max={24}
		step={1}
		bind:value={fontSize}
		showValue
		formatValue={(v) => `${v}px`}
	/>
	<Slider aria-label="Screen brightness" bind:value={brightness} />
</div>
