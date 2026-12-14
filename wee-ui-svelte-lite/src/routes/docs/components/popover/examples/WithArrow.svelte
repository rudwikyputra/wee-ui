<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Popover from '#lib/components/ui/Popover.svelte';
</script>

<Popover arrow side="top" label="Keyboard shortcut" class="w-56">
	{#snippet trigger({ props })}
		<Button variant="secondary" {...props}>What's new?</Button>
	{/snippet}
	<p class="text-muted-foreground">
		Search now opens with <span class="font-mono">⌘K</span> from any page.
	</p>
</Popover>
