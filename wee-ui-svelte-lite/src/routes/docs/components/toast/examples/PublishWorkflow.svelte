<script lang="ts">
	import { Rocket, RotateCcw } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast } from '#lib/components/ui/toast.svelte.ts';

	let status = $state<'draft' | 'publishing' | 'live'>('draft');
	let publishedAt = $state<string | null>(null);

	function publish() {
		if (status === 'publishing') return;
		status = 'publishing';

		const job = new Promise<{ version: string }>((resolve) => {
			setTimeout(() => resolve({ version: 'v2.4.0' }), 1400);
		});

		void toast
			.promise(job, {
				loading: 'Publishing release v2.4.0…',
				success: (res) => `Release ${res.version} is now live`,
				error: 'Publish failed'
			})
			.then(() => {
				status = 'live';
				publishedAt = 'Just now';
			});
	}

	function rollback() {
		status = 'draft';
		publishedAt = null;
		toast.warning('Release rolled back', {
			description: 'Reverted v2.4.0 back to draft.',
			action: {
				label: 'Republish',
				onClick: publish
			}
		});
	}
</script>

<Card padding="md" class="w-full max-w-md space-y-4">
	<div class="flex items-start justify-between gap-3">
		<div class="min-w-0">
			<div class="flex items-center gap-2">
				<p class="text-sm font-semibold text-foreground">Release</p>
				<span class="font-mono text-xs text-muted-foreground tabular-nums">v2.4.0</span>
			</div>
			<p class="mt-0.5 text-xs text-muted-foreground">
				{#if status === 'live' && publishedAt}
					Deployed to production · <span class="font-mono tabular-nums">{publishedAt}</span>
				{:else if status === 'publishing'}
					Building assets and pushing edge routes…
				{:else}
					Ready for production rollout (<span class="font-mono tabular-nums">14</span> files changed)
				{/if}
			</p>
		</div>

		{#if status === 'live'}
			<Badge variant="mint" dot>Live</Badge>
		{:else if status === 'publishing'}
			<Badge variant="violet" dot>Publishing</Badge>
		{:else}
			<Badge variant="default" dot>Draft</Badge>
		{/if}
	</div>

	<div class="flex items-center justify-end gap-2 border-t border-border pt-3">
		{#if status === 'live'}
			<Button variant="outline" size="sm" onclick={rollback}>
				<RotateCcw class="h-3.5 w-3.5" />
				Roll back
			</Button>
		{:else}
			<Button variant="primary" size="sm" disabled={status === 'publishing'} onclick={publish}>
				<Rocket class="h-3.5 w-3.5" />
				{status === 'publishing' ? 'Publishing…' : 'Publish release'}
			</Button>
		{/if}
	</div>
</Card>

<Toast />
