<script lang="ts">
	import { CalendarDate, type DateValue, getLocalTimeZone, today } from '@internationalized/date';
	import DatePicker from '#lib/components/ui/DatePicker.svelte';

	const minDate = today(getLocalTimeZone());
	const maxDate = new CalendarDate(minDate.year, minDate.month, 1).add({ months: 2, days: -1 });

	let value = $state<DateValue | undefined>(undefined);
</script>

<DatePicker
	class="w-full max-w-xs"
	label="Deployment window"
	hint={`Pick a date between ${minDate.toString()} and ${maxDate.toString()}.`}
	minValue={minDate}
	maxValue={maxDate}
	bind:value
/>
