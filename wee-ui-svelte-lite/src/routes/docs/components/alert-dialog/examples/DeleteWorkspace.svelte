<script lang="ts">
	import { Trash2, TriangleAlert } from 'lucide-svelte';
	import AlertDialog from '#lib/components/ui/AlertDialog.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	const workspaceSlug = 'acme-prod';

	let confirmation = $state('');
	let deleted = $state(false);

	const canDelete = $derived(confirmation.trim() === workspaceSlug);

	async function deleteWorkspace() {
		await new Promise((resolve) => setTimeout(resolve, 1000));
		deleted = true;
		confirmation = '';
	}
</script>

<Card class="w-full max-w-md border-pop-coral/35">
	{#if deleted}
		<div class="flex items-center justify-between gap-4">
			<div>
				<p class="text-sm font-semibold text-foreground">Workspace deleted</p>
				<p class="mt-0.5 text-xs text-muted-foreground">
					<span class="font-mono">{workspaceSlug}</span> and its deployments were removed.
				</p>
			</div>
			<Button variant="outline" size="sm" onclick={() => (deleted = false)}>Restore demo</Button>
		</div>
	{:else}
		<div class="space-y-4">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Danger zone</h3>
				<p class="mt-1 text-xs leading-relaxed text-muted-foreground">
					Deleting <span class="font-mono text-foreground">{workspaceSlug}</span> removes all projects,
					API keys and billing history permanently.
				</p>
			</div>

			<Input
				label={`Type ${workspaceSlug} to confirm`}
				placeholder={workspaceSlug}
				bind:value={confirmation}
				inputClass="font-mono"
				hint="This unlocks the delete button below."
			/>

			<div class="flex justify-end">
				<AlertDialog
					variant="destructive"
					title={`Delete ${workspaceSlug}?`}
					description="This action cannot be undone. Everything inside the workspace will be erased."
					confirmLabel="Delete workspace"
					onConfirm={deleteWorkspace}
				>
					{#snippet trigger({ props })}
						<Button {...props} variant="destructive" size="sm" disabled={!canDelete}>
							<Trash2 class="h-4 w-4" />Delete workspace
						</Button>
					{/snippet}
					{#snippet icon()}
						<TriangleAlert class="h-5 w-5" />
					{/snippet}
					<div
						class="grid grid-cols-3 gap-2 rounded-lg border border-border bg-surface-subtle/60 p-3 text-xs"
					>
						<div>
							<p class="text-muted-foreground">Projects</p>
							<p class="mt-0.5 font-mono font-semibold tabular-nums">4</p>
						</div>
						<div>
							<p class="text-muted-foreground">API keys</p>
							<p class="mt-0.5 font-mono font-semibold tabular-nums">12</p>
						</div>
						<div>
							<p class="text-muted-foreground">Members</p>
							<p class="mt-0.5 font-mono font-semibold tabular-nums">7</p>
						</div>
					</div>
				</AlertDialog>
			</div>
		</div>
	{/if}
</Card>
