<script lang="ts">
	import Skeleton from '#lib/components/ui/Skeleton.svelte';
</script>

<div class="flex w-full max-w-sm items-center gap-3">
	<Skeleton variant="circle" width="44px" height="44px" />
	<div class="min-w-0 flex-1 space-y-2">
		<Skeleton variant="text" class="w-40" />
		<Skeleton variant="text" class="h-3 w-full" />
	</div>
</div>
