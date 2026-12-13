<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import SlideOverDrawer from '#lib/components/ui/SlideOverDrawer.svelte';

	let side = $state<'left' | 'right'>('right');
	let open = $state(false);

	function show(next: 'left' | 'right') {
		side = next;
		open = true;
	}
</script>

<div class="flex gap-2">
	<Button variant="outline" onclick={() => show('left')}>Open left</Button>
	<Button variant="outline" onclick={() => show('right')}>Open right</Button>
</div>

<SlideOverDrawer bind:open {side} size="sm" title={`From the ${side}`}>
	<p class="text-sm text-muted-foreground">Left works well for navigation, right for details.</p>
</SlideOverDrawer>
