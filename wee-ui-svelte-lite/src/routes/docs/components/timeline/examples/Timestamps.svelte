<script lang="ts">
	import Timeline, { type TimelineItem } from '#lib/components/ui/Timeline.svelte';

	const items: TimelineItem[] = [
		{
			id: 'audit-4',
			title: 'API key rotated',
			description: 'Replaced production signing secret key_live_08f2.',
			timestamp: '2026-12-14 09:48:11',
			status: 'mint'
		},
		{
			id: 'audit-3',
			title: 'Webhook endpoint verified',
			description: 'Confirmed HMAC signature delivery to billing.acme.dev.',
			timestamp: '2026-12-14 09:42:08',
			status: 'sky'
		},
		{
			id: 'audit-2',
			title: 'Rate limit threshold raised',
			description: 'Increased burst quota from 1,200 to 2,500 req/min.',
			timestamp: '2026-12-14 09:15:44',
			status: 'amber'
		},
		{
			id: 'audit-1',
			title: 'Workspace session started',
			description: 'Signed in with hardware passkey from Jakarta, ID.',
			timestamp: '2026-12-14 08:59:02',
			status: 'violet'
		}
	];
</script>

<Timeline {items} aria-label="Security audit log" class="w-full max-w-lg" />
