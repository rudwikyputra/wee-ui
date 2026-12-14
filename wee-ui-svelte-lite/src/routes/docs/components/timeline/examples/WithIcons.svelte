<script lang="ts">
	import { AlertTriangle, GitPullRequest, Rocket, ShieldCheck } from 'lucide-svelte';
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	const items: TimelineItem[] = [
		{
			id: 'deployed',
			title: 'Edge deployment live',
			description: 'Traffic shifted 100% to revision rev-84b2.',
			timestamp: '4m ago',
			status: 'mint',
			icon: Rocket
		},
		{
			id: 'security',
			title: 'Dependency audit verified',
			description: 'No high-severity CVEs found in lockfile scan.',
			timestamp: '19m ago',
			status: 'sky',
			icon: ShieldCheck
		},
		{
			id: 'merged',
			title: 'Pull request merged',
			description: 'Added Timeline primitive and ActivityTimeline integration.',
			timestamp: '42m ago',
			status: 'violet',
			badge: 'PR #54',
			icon: GitPullRequest
		},
		{
			id: 'warning',
			title: 'Preview cache warmed slowly',
			description: 'Cold CDN region took 4.2s on first edge request.',
			timestamp: '1h ago',
			status: 'amber',
			icon: AlertTriangle
		}
	];
</script>

<Timeline {items} class="w-full max-w-md" />
