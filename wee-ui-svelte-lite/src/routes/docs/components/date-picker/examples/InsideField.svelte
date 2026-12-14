<script lang="ts">
	import { CalendarDate, type DateValue } from '@internationalized/date';
	import DatePicker from '#lib/components/ui/DatePicker.svelte';
	import Field from '#lib/components/ui/Field.svelte';

	let startDate = $state<DateValue | undefined>(new CalendarDate(2026, 12, 14));
	let deadline = $state<DateValue | undefined>(undefined);
</script>

<div class="w-full max-w-xs space-y-4">
	<Field label="Start date" required hint="Billing cycle begins on this date.">
		{#snippet children(field)}
			<DatePicker
				id={field.id}
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={startDate}
			/>
		{/snippet}
	</Field>

	<Field
		label="Submission deadline"
		required
		error={deadline ? undefined : 'Select a submission deadline.'}
	>
		{#snippet children(field)}
			<DatePicker
				id={field.id}
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={deadline}
			/>
		{/snippet}
	</Field>
</div>
