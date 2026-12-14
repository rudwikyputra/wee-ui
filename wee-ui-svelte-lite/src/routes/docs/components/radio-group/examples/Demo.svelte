<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const items: RadioGroupItem[] = [
		{
			value: 'all',
			label: 'Everything',
			description: 'Direct messages, mentions and build status.'
		},
		{
			value: 'mentions',
			label: 'Mentions only',
			description: 'Only notify when someone tags you directly.'
		},
		{
			value: 'none',
			label: 'Nothing',
			description: 'Mute all workspace notifications.'
		}
	];

	let value = $state('mentions');
</script>

<RadioGroup {items} bind:value aria-label="Notification preference" class="w-full max-w-sm" />
