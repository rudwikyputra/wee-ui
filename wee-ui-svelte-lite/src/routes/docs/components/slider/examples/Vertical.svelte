<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';

	let low = $state(3);
	let mid = $state(0);
	let high = $state(-4);

	const formatDb = (v: number) => `${v > 0 ? '+' : ''}${v} dB`;
</script>

<div class="flex items-end justify-center gap-10">
	<Slider
		orientation="vertical"
		label="Low"
		min={-12}
		max={12}
		step={1}
		showValue
		formatValue={formatDb}
		bind:value={low}
	/>
	<Slider
		orientation="vertical"
		label="Mid"
		min={-12}
		max={12}
		step={1}
		showValue
		formatValue={formatDb}
		bind:value={mid}
	/>
	<Slider
		orientation="vertical"
		label="High"
		min={-12}
		max={12}
		step={1}
		showValue
		formatValue={formatDb}
		bind:value={high}
	/>
</div>
