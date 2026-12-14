<script lang="ts">
	import Skeleton from '#lib/components/ui/Skeleton.svelte';
</script>

<div class="w-full max-w-sm space-y-4">
	<div class="flex items-center gap-3">
		<Skeleton variant="circle" width="40px" height="40px" />
		<div class="min-w-0 flex-1 space-y-2">
			<Skeleton variant="text" width="140px" />
			<Skeleton variant="text" class="h-3 w-48" />
		</div>
	</div>
	<div class="flex items-center gap-3">
		<Skeleton variant="circle" width="48px" height="48px" />
		<div class="min-w-0 flex-1 space-y-2">
			<Skeleton variant="text" width="160px" />
			<Skeleton variant="text" lines={2} class="max-w-xs" height="12px" />
		</div>
	</div>
</div>
