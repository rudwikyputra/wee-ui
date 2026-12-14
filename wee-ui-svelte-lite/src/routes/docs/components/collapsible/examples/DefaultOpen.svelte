<script lang="ts">
	import Collapsible from '#lib/components/ui/Collapsible.svelte';

	let open = $state(true);
</script>

<div class="w-full max-w-md space-y-2">
	<Collapsible bind:open label="Order summary" icon>
		<p class="text-sm text-muted-foreground">This starts open because open is true.</p>
	</Collapsible>
	<p class="font-mono text-xs text-muted-foreground">open = {open}</p>
</div>
