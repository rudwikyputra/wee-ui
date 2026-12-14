<script lang="ts">
	import { KeyRound } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';

	let status = $state('');
</script>

<Card padding="none" class="w-full max-w-md overflow-hidden">
	<div class="flex items-center justify-between gap-3 border-b border-border px-5 py-3.5">
		<div>
			<h4 class="text-sm font-semibold text-foreground">API keys</h4>
			<p class="text-xs text-muted-foreground">Manage scoped tokens for CI and scripts.</p>
		</div>
		<Button variant="outline" size="sm" onclick={() => (status = 'Key modal opened')}>
			Create key
		</Button>
	</div>
	<EmptyState
		bordered={false}
		title="No active API keys"
		description="Generate a token to authenticate CLI workflows and automated deployments."
	>
		{#snippet icon()}
			<KeyRound class="h-5 w-5" />
		{/snippet}
		{#snippet action()}
			<Button size="sm" onclick={() => (status = 'First API key requested')}>
				Generate first key
			</Button>
		{/snippet}
	</EmptyState>
	{#if status}
		<p class="border-t border-border bg-surface-subtle/40 px-5 py-2 text-xs text-muted-foreground">
			{status}
		</p>
	{/if}
</Card>
