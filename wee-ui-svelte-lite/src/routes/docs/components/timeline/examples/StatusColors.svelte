<script lang="ts">
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	const items: TimelineItem[] = [
		{
			id: 'mint',
			title: 'Mint · Completed or healthy',
			description: 'Used for settled payments, passing checks, and live releases.',
			status: 'mint',
			badge: 'mint'
		},
		{
			id: 'violet',
			title: 'Violet · Primary or team event',
			description: 'Highlights brand actions, member invites, and merged work.',
			status: 'violet',
			badge: 'violet'
		},
		{
			id: 'sky',
			title: 'Sky · Informational update',
			description: 'Tracks telemetry rollouts, sync tasks, and background jobs.',
			status: 'sky',
			badge: 'sky'
		},
		{
			id: 'amber',
			title: 'Amber · Attention required',
			description: 'Flags pending reviews, elevated latency, or permission edits.',
			status: 'amber',
			badge: 'amber'
		},
		{
			id: 'coral',
			title: 'Coral · Error or refund',
			description: 'Calls out failed webhooks, reverted deploys, or refunds.',
			status: 'coral',
			badge: 'coral'
		},
		{
			id: 'default',
			title: 'Default · Neutral entry',
			description: 'Subtle hairline tone for routine logs without semantic weight.',
			status: 'default',
			badge: 'default'
		}
	];
</script>

<Timeline {items} class="w-full max-w-md" />
