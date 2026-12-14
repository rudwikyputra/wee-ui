<script lang="ts">
	import { Search } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Tooltip from '#lib/components/ui/Tooltip.svelte';
</script>

<Tooltip text="Search" shortcut={['⌘', 'K']}>
	{#snippet trigger({ props })}
		<Button variant="secondary" {...props}>
			<Search class="h-4 w-4" />Search
		</Button>
	{/snippet}
</Tooltip>
