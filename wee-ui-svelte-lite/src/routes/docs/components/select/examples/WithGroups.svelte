<script lang="ts">
	import Select, { type SelectGroup } from '#lib/components/ui/Select.svelte';

	const groups: SelectGroup[] = [
		{
			label: 'Asia-Pacific',
			items: [
				{ value: 'asia-jakarta', label: 'Jakarta (WIB)' },
				{ value: 'asia-singapore', label: 'Singapore (SGT)' },
				{ value: 'asia-tokyo', label: 'Tokyo (JST)' }
			]
		},
		{
			label: 'Americas & Europe',
			items: [
				{ value: 'america-los-angeles', label: 'Los Angeles (PST)' },
				{ value: 'america-new-york', label: 'New York (EST)' },
				{ value: 'europe-london', label: 'London (GMT)' }
			]
		}
	];

	let timezone = $state('asia-jakarta');
</script>

<Select
	class="w-full max-w-xs"
	label="Timezone"
	{groups}
	bind:value={timezone}
	hint="Used for scheduled digests and report timestamps."
/>
