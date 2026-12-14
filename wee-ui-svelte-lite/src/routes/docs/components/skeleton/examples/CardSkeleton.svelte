<script lang="ts">
	import Card from '#lib/components/ui/Card.svelte';
	import Skeleton from '#lib/components/ui/Skeleton.svelte';
</script>

<Card class="w-full max-w-sm space-y-4">
	<Skeleton variant="rect" height="140px" />
	<div class="space-y-2">
		<Skeleton variant="text" class="h-5 w-44" />
		<Skeleton variant="text" lines={2} height="12px" />
	</div>
	<div class="flex items-center justify-between pt-1">
		<Skeleton variant="text" width="72px" height="24px" />
		<Skeleton variant="rect" class="h-8 w-24 rounded-lg" />
	</div>
</Card>
