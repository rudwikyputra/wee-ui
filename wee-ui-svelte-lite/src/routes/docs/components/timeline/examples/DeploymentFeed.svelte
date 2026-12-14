<script lang="ts">
	import { Database, GitMerge, Rocket, ShieldCheck } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	type DeployMeta = {
		commit: string;
		branch: string;
		duration: string;
	};

	const items: TimelineItem[] = [
		{
			id: 'deploy-prod',
			title: 'Production cluster updated',
			description: 'Canary health checks stayed at 100% across all edge regions.',
			timestamp: '10:14:22 UTC',
			status: 'mint',
			badge: 'Live',
			icon: Rocket,
			meta: { commit: '9f3c1a8', branch: 'main', duration: '42s' } satisfies DeployMeta
		},
		{
			id: 'migrate-db',
			title: 'Schema migration applied',
			description: 'Added composite index on audit_events(workspace_id, created_at).',
			timestamp: '10:13:40 UTC',
			status: 'sky',
			badge: '0042_idx',
			icon: Database,
			meta: { commit: '9f3c1a8', branch: 'main', duration: '1.8s' } satisfies DeployMeta
		},
		{
			id: 'verify-policy',
			title: 'Security policy checks passed',
			description: 'Signed provenance attestation and container SBOM verified.',
			timestamp: '10:12:55 UTC',
			status: 'violet',
			badge: 'Verified',
			icon: ShieldCheck,
			meta: { commit: '4b8e02d', branch: 'feat/timeline', duration: '19s' } satisfies DeployMeta
		},
		{
			id: 'merge-pr',
			title: 'Merged PR #54 into main',
			description: 'Introduced Timeline UI primitive and ActivityTimeline block refactor.',
			timestamp: '10:11:09 UTC',
			status: 'amber',
			badge: 'PR #54',
			icon: GitMerge,
			meta: { commit: '4b8e02d', branch: 'feat/timeline', duration: '2m 14s' } satisfies DeployMeta
		}
	];
</script>

<Card class="w-full max-w-2xl">
	<div class="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
		<div>
			<div class="flex items-center gap-2">
				<h3 class="text-sm font-semibold tracking-tight text-foreground">Deployment Feed</h3>
				<Badge variant="mint" dot>Healthy</Badge>
			</div>
			<p class="mt-0.5 text-xs text-muted-foreground">
				Recent pipeline milestones for <span class="font-mono text-foreground">wee-ui-docs</span>
			</p>
		</div>
		<Badge variant="default" class="font-mono text-[11px] tabular-nums">v2.4.1</Badge>
	</div>

	<Timeline {items} aria-label="Deployment feed">
		{#snippet footer(entry)}
			{@const details = entry.meta as DeployMeta}
			<div class="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
				<span
					class="rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-[11px] text-foreground tabular-nums"
				>
					{details.commit}
				</span>
				<span class="font-mono text-[11px]">{details.branch}</span>
				<span class="text-border" aria-hidden="true">&middot;</span>
				<span class="font-mono text-[11px] tabular-nums">{details.duration}</span>
			</div>
		{/snippet}
	</Timeline>
</Card>
