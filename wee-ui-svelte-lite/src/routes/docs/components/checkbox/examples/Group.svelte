<script lang="ts">
	import CheckboxGroup, { type CheckboxOption } from '#lib/components/ui/CheckboxGroup.svelte';

	const channels: CheckboxOption[] = [
		{ value: 'email', label: 'Email' },
		{ value: 'push', label: 'Push' },
		{ value: 'sms', label: 'SMS' }
	];

	const weekdays: CheckboxOption[] = [
		{ value: 'mon', label: 'Mon' },
		{ value: 'wed', label: 'Wed' },
		{ value: 'fri', label: 'Fri' }
	];

	let selectedChannels = $state(['email']);
	let selectedDays = $state(['mon', 'fri']);
</script>

<div class="w-full max-w-sm space-y-5">
	<CheckboxGroup label="Channels" items={channels} bind:value={selectedChannels} />
	<CheckboxGroup
		label="Digest days"
		orientation="horizontal"
		items={weekdays}
		bind:value={selectedDays}
	/>
</div>
