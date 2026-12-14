<script lang="ts">
	import { Bold, Italic, Link, Underline } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Tooltip from '#lib/components/ui/Tooltip.svelte';

	const tools = [
		{ label: 'Bold', icon: Bold, keys: ['⌘', 'B'] },
		{ label: 'Italic', icon: Italic, keys: ['⌘', 'I'] },
		{ label: 'Underline', icon: Underline, keys: ['⌘', 'U'] },
		{ label: 'Insert link', icon: Link, keys: ['⌘', 'K'] }
	];
</script>

<div
	class="flex gap-1 rounded-xl border border-border bg-surface p-1"
	role="toolbar"
	aria-label="Formatting"
>
	{#each tools as tool (tool.label)}
		<Tooltip text={tool.label} shortcut={tool.keys} side="bottom">
			{#snippet trigger({ props })}
				<Button variant="ghost" size="icon" aria-label={tool.label} {...props}>
					<tool.icon class="h-4 w-4" />
				</Button>
			{/snippet}
		</Tooltip>
	{/each}
</div>
