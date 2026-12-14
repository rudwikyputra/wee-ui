<script lang="ts">
	import { type DateValue, isWeekend } from '@internationalized/date';
	import DatePicker from '#lib/components/ui/DatePicker.svelte';

	let value = $state<DateValue | undefined>(undefined);
</script>

<DatePicker
	class="w-full max-w-xs"
	label="Support handoff"
	hint="Weekends are disabled; the 15th of each month is unavailable."
	isDateDisabled={(date) => isWeekend(date, 'en-US')}
	isDateUnavailable={(date) => date.day === 15}
	bind:value
/>
