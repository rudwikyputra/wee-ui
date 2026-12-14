<script lang="ts">
	import { FolderPlus } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';

	let connected = $state(false);
	let feedback = $state('');
</script>

<div class="w-full max-w-md space-y-3">
	<EmptyState
		title={connected ? 'Repository linked' : 'No repositories connected'}
		description={connected
			? 'Preview deployments are ready. Push a branch to trigger your first build.'
			: 'Connect a GitHub repository to start tracking pull requests and preview builds.'}
	>
		{#snippet icon()}
			<FolderPlus class="h-5 w-5" />
		{/snippet}
		{#snippet action()}
			<Button
				size="sm"
				onclick={() => {
					connected = !connected;
					feedback = '';
				}}
			>
				{connected ? 'Disconnect' : 'Connect repository'}
			</Button>
			<Button variant="outline" size="sm" onclick={() => (feedback = 'Opening import guide...')}>
				Import manually
			</Button>
		{/snippet}
	</EmptyState>

	{#if feedback}
		<p class="text-center text-xs text-muted-foreground">{feedback}</p>
	{/if}
</div>
