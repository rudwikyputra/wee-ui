<script lang="ts">
	import { Clock } from 'lucide-svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
</script>

<EmptyState
	compact
	class="w-full max-w-sm"
	title="No recent activity"
	description="Events from your workspace appear here once your team starts shipping."
>
	{#snippet icon()}
		<Clock class="h-4 w-4" />
	{/snippet}
</EmptyState>
