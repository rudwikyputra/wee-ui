<script lang="ts">
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	const items: TimelineItem[] = [
		{
			id: 'release',
			title: 'Production release promoted',
			description: 'Rolled out edge workers across 18 regions with zero dropped requests.',
			timestamp: '09:42 UTC',
			status: 'mint',
			badge: 'v2.4.1'
		},
		{
			id: 'checks',
			title: 'Automated test suite passed',
			description: 'All 142 integration checks cleared on main before promotion.',
			timestamp: '09:38 UTC',
			status: 'violet',
			badge: '142/142'
		},
		{
			id: 'queued',
			title: 'Build artifacts archived',
			description: 'Signed container digest stored in the release registry.',
			timestamp: '09:15 UTC',
			status: 'sky'
		}
	];
</script>

<Timeline {items} class="w-full max-w-md" />
