<script lang="ts">
	import Combobox, { type ComboboxGroup } from '#lib/components/ui/Combobox.svelte';

	const regionGroups: ComboboxGroup[] = [
		{
			label: 'Asia-Pacific',
			items: [
				{ value: 'ap-southeast-3', label: 'Jakarta (ap-southeast-3)' },
				{ value: 'ap-southeast-1', label: 'Singapore (ap-southeast-1)' },
				{ value: 'ap-northeast-1', label: 'Tokyo (ap-northeast-1)' }
			]
		},
		{
			label: 'Americas & Europe',
			items: [
				{ value: 'us-east-1', label: 'N. Virginia (us-east-1)' },
				{ value: 'us-west-2', label: 'Oregon (us-west-2)' },
				{ value: 'eu-central-1', label: 'Frankfurt (eu-central-1)' }
			]
		}
	];

	let region = $state('ap-southeast-3');
</script>

<Combobox
	class="w-full max-w-xs"
	label="Cluster region"
	placeholder="Search regions..."
	groups={regionGroups}
	bind:value={region}
	hint="Empty groups hide automatically while filtering."
/>
