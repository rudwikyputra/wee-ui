<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Spinner from '#lib/components/ui/Spinner.svelte';

	type SaveState = 'unsaved' | 'saving' | 'saved';

	let status = $state<SaveState>('unsaved');
	let revision = $state(14);
	let lastSynced = $state('14:20 UTC');

	const isSaving = $derived(status === 'saving');

	$effect(() => {
		if (status !== 'saving') return;
		const timer = setTimeout(() => {
			revision += 1;
			lastSynced = 'Just now';
			status = 'saved';
		}, 1400);
		return () => clearTimeout(timer);
	});

	function handleSave() {
		if (isSaving) return;
		status = 'saving';
	}

	function handleMarkDirty() {
		if (isSaving) return;
		status = 'unsaved';
	}
</script>

<Card class="w-full max-w-md space-y-4">
	<div class="flex items-start justify-between gap-3">
		<div class="min-w-0">
			<p class="text-sm font-semibold text-foreground">Workspace webhook</p>
			<p class="mt-0.5 font-mono text-xs text-muted-foreground tabular-nums">
				Rev #{revision} · Synced {lastSynced}
			</p>
		</div>
		{#if status === 'saving'}
			<Badge variant="violet" dot>Syncing</Badge>
		{:else if status === 'saved'}
			<Badge variant="mint" dot>Synced</Badge>
		{:else}
			<Badge variant="amber" dot>Unsaved</Badge>
		{/if}
	</div>

	<div class="rounded-lg border border-border bg-surface-subtle/60 px-3 py-2.5 text-xs">
		<p class="font-mono text-foreground">https://api.acme.dev/hooks/billing</p>
		<div class="mt-1.5 min-h-4 text-muted-foreground">
			{#if isSaving}
				<Spinner size="sm" showLabel label="Verifying endpoint signature..." class="text-primary" />
			{:else if status === 'saved'}
				All webhook events are active and verified.
			{:else}
				Retry interval changed from 30s to 15s. Save to apply.
			{/if}
		</div>
	</div>

	<div class="flex items-center justify-end gap-2">
		<Button
			variant="ghost"
			size="sm"
			onclick={handleMarkDirty}
			disabled={isSaving || status === 'unsaved'}
		>
			Simulate edit
		</Button>
		<Button
			size="sm"
			onclick={handleSave}
			disabled={isSaving || status === 'saved'}
			aria-busy={isSaving}
		>
			{#if isSaving}
				<Spinner size="sm" aria-hidden="true" />
				Saving...
			{:else if status === 'saved'}
				Saved
			{:else}
				Save changes
			{/if}
		</Button>
	</div>
</Card>
