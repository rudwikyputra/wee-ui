<script lang="ts">
	import { Copy } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Tooltip from '#lib/components/ui/Tooltip.svelte';
</script>

<Tooltip text="Copy to clipboard">
	{#snippet trigger({ props })}
		<Button variant="outline" size="icon" aria-label="Copy to clipboard" {...props}>
			<Copy class="h-4 w-4" />
		</Button>
	{/snippet}
</Tooltip>
