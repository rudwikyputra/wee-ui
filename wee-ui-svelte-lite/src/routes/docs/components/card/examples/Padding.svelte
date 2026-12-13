<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
</script>

<div class="grid w-full max-w-xl gap-3 sm:grid-cols-2">
	<Card padding="none"><p class="text-xs text-muted-foreground">padding="none"</p></Card>
	<Card padding="sm"><p class="text-xs text-muted-foreground">padding="sm"</p></Card>
	<Card padding="md"><p class="text-xs text-muted-foreground">padding="md" (default)</p></Card>
	<Card padding="lg"><p class="text-xs text-muted-foreground">padding="lg"</p></Card>
</div>
