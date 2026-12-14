<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Progress from '#lib/components/ui/Progress.svelte';

	let value = $state(35);

	function step(delta: number) {
		value = Math.min(100, Math.max(0, value + delta));
	}
</script>

<div class="w-full max-w-sm space-y-4">
	<Progress {value} label="Build progress" showValue />
	<div class="flex items-center gap-2">
		<Button variant="outline" size="sm" onclick={() => step(-15)} disabled={value <= 0}>
			-15%
		</Button>
		<Button variant="primary" size="sm" onclick={() => step(15)} disabled={value >= 100}>
			+15%
		</Button>
		<Button variant="ghost" size="sm" onclick={() => (value = 0)} disabled={value === 0}>
			Reset
		</Button>
	</div>
</div>
