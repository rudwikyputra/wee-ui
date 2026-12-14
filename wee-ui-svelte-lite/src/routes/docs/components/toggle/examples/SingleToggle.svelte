<script lang="ts">
	import { Bold, Italic, Pin } from 'lucide-svelte';
	import Toggle from '#lib/components/ui/Toggle.svelte';

	let bold = $state(true);
	let italic = $state(false);
	let pinned = $state(true);
</script>

<div class="flex flex-wrap items-center gap-3">
	<Toggle bind:pressed={bold}>
		<Bold class="h-4 w-4" />
		Default
	</Toggle>
	<Toggle variant="outline" bind:pressed={italic}>
		<Italic class="h-4 w-4" />
		Outline
	</Toggle>
	<Toggle variant="outline" size="sm" bind:pressed={pinned}>
		<Pin class="h-3.5 w-3.5" />
		Small
	</Toggle>
</div>
