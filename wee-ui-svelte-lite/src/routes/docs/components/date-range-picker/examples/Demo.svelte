<script lang="ts">
	import type { DateRange } from 'bits-ui';
	import DateRangePicker from '#lib/components/ui/DateRangePicker.svelte';

	let value = $state<DateRange | undefined>(undefined);
</script>

<div class="w-full max-w-sm space-y-2">
	<DateRangePicker
		label="Reporting window"
		hint="Pick a preset or select start and end dates."
		clearable
		bind:value
	/>
	<p class="text-xs text-muted-foreground">
		Selected:
		<span class="font-mono tabular-nums">
			{value?.start && value?.end ? `${value.start.toString()} → ${value.end.toString()}` : '—'}
		</span>
	</p>
</div>
