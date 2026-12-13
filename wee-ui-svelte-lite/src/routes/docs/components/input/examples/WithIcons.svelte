<script lang="ts">
	import { Search } from 'lucide-svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';
</script>

<div class="w-full max-w-xs space-y-4">
	<Input placeholder="Search" aria-label="Search">
		{#snippet leading()}
			<Search class="h-4 w-4" />
		{/snippet}
		{#snippet trailing()}
			<Kbd size="sm">/</Kbd>
		{/snippet}
	</Input>
	<Input label="Price" type="number" placeholder="0">
		{#snippet leading()}
			<span class="text-xs">$</span>
		{/snippet}
		{#snippet trailing()}
			<span class="text-xs">USD</span>
		{/snippet}
	</Input>
</div>
