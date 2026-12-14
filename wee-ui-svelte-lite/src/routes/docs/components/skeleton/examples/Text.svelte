<script lang="ts">
	import Skeleton from '#lib/components/ui/Skeleton.svelte';
</script>

<div class="w-full max-w-md space-y-5">
	<div class="space-y-1.5">
		<p class="text-xs font-medium text-muted-foreground">Single line</p>
		<Skeleton variant="text" width="220px" />
	</div>
	<div class="space-y-1.5">
		<p class="text-xs font-medium text-muted-foreground">Paragraph (lines=3)</p>
		<Skeleton variant="text" lines={3} />
	</div>
</div>
