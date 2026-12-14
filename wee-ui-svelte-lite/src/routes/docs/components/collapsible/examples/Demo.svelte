<script lang="ts">
	import Collapsible from '#lib/components/ui/Collapsible.svelte';
</script>

<Collapsible label="Show release notes" icon class="max-w-md">
	<ul class="space-y-1.5 rounded-lg border border-border bg-surface-subtle p-3 text-sm">
		<li class="text-foreground">New Accordion and Collapsible components</li>
		<li class="text-muted-foreground">Faster docs search</li>
		<li class="text-muted-foreground">Smaller bundle for charts</li>
	</ul>
</Collapsible>
