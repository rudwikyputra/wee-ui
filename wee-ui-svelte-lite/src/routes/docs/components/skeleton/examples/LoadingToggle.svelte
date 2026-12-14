<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Skeleton from '#lib/components/ui/Skeleton.svelte';

	let loading = $state(true);
</script>

<div class="w-full max-w-md space-y-3">
	<div class="flex items-center justify-between">
		<p class="text-xs font-medium text-muted-foreground">
			State: <span class="font-mono text-foreground">{loading ? 'loading' : 'ready'}</span>
		</p>
		<Button variant="outline" size="sm" onclick={() => (loading = !loading)}>
			{loading ? 'Show loaded' : 'Show skeleton'}
		</Button>
	</div>

	<Card class="space-y-4" aria-busy={loading}>
		{#if loading}
			<div class="flex items-start justify-between gap-3">
				<div class="flex min-w-0 flex-1 items-center gap-3">
					<Skeleton variant="circle" width="40px" height="40px" />
					<div class="min-w-0 flex-1 space-y-2">
						<Skeleton variant="text" width="136px" />
						<Skeleton variant="text" class="h-3 w-44" />
					</div>
				</div>
				<Skeleton variant="rect" class="h-6 w-16 rounded-full" />
			</div>
			<Skeleton variant="text" lines={2} height="12px" />
			<div class="flex items-center justify-between border-t border-border pt-3">
				<Skeleton variant="text" width="96px" height="12px" />
				<Skeleton variant="rect" class="h-8 w-24 rounded-lg" />
			</div>
		{:else}
			<div class="flex items-start justify-between gap-3">
				<div class="flex min-w-0 items-center gap-3">
					<div
						class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-primary/12 text-xs font-semibold text-primary"
					>
						RH
					</div>
					<div class="min-w-0">
						<p class="truncate text-sm font-semibold text-foreground">Rina Halim</p>
						<p class="truncate text-xs text-muted-foreground">rina@wee-ui.dev</p>
					</div>
				</div>
				<Badge variant="mint" dot>Active</Badge>
			</div>
			<p class="text-xs leading-5 text-muted-foreground">
				Workspace owner with billing access and production deploy permissions.
			</p>
			<div class="flex items-center justify-between border-t border-border pt-3">
				<span class="font-mono text-xs text-muted-foreground tabular-nums">Synced 2m ago</span>
				<Button variant="outline" size="sm">View profile</Button>
			</div>
		{/if}
	</Card>
</div>
