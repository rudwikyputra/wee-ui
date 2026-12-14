<script lang="ts">
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	const items: TimelineItem[] = [
		{
			id: 'step-3',
			title: 'Invoice emailed to customer',
			description: 'PDF receipt delivered to billing@northstar.studio.',
			timestamp: '12m ago'
		},
		{
			id: 'step-2',
			title: 'Payment authorized',
			description: 'Card charge verified through Stripe Radar.',
			timestamp: '14m ago'
		},
		{
			id: 'step-1',
			title: 'Checkout session created',
			description: 'Agency Annual plan selected with 12 workspace seats.',
			timestamp: '18m ago'
		}
	];
</script>

<Timeline {items} class="w-full max-w-md" />
