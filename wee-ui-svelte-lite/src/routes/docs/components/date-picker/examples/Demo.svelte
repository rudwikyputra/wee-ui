<script lang="ts">
	import type { DateValue } from '@internationalized/date';
	import DatePicker from '#lib/components/ui/DatePicker.svelte';

	let value = $state<DateValue | undefined>(undefined);
</script>

<div class="w-full max-w-xs space-y-2">
	<DatePicker label="Launch date" hint="Type a date or open the calendar." clearable bind:value />
	<p class="text-xs text-muted-foreground">
		Selected: <span class="font-mono tabular-nums">{value ? value.toString() : '—'}</span>
	</p>
</div>
