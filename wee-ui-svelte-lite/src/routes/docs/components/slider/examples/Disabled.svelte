<script lang="ts">
	import Slider from '#lib/components/ui/Slider.svelte';
</script>

<div class="w-full max-w-sm space-y-5">
	<Slider label="Rate limit" value={40} showValue formatValue={(v) => `${v} req/s`} disabled />
	<Slider type="multiple" label="Maintenance window" value={[20, 70]} showValue disabled />
</div>
