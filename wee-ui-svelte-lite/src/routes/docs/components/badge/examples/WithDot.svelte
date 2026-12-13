<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Badge variant="mint" dot>Online</Badge>
	<Badge variant="amber" dot>Pending</Badge>
	<Badge variant="coral" dot>Failed</Badge>
	<Badge variant="outline" dot>Draft</Badge>
</div>
