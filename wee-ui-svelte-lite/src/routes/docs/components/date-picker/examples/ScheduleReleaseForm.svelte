<script lang="ts">
	import { type DateValue, getLocalTimeZone, isWeekend, today } from '@internationalized/date';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import DatePicker from '#lib/components/ui/DatePicker.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	const minDate = today(getLocalTimeZone());

	let version = $state('v2.4.0');
	let freezeDate = $state<DateValue | undefined>(undefined);
	let releaseDate = $state<DateValue | undefined>(undefined);

	let versionError = $state<string | undefined>();
	let freezeError = $state<string | undefined>();
	let releaseError = $state<string | undefined>();
	let scheduledMessage = $state<string | undefined>();

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const trimmed = version.trim();
		versionError = trimmed ? undefined : 'Enter a release tag.';
		freezeError = freezeDate ? undefined : 'Select a code freeze date.';

		if (!releaseDate) {
			releaseError = 'Select a release date.';
		} else if (freezeDate && releaseDate.compare(freezeDate) < 0) {
			releaseError = 'Release date must be on or after code freeze.';
		} else {
			releaseError = undefined;
		}

		if (versionError || freezeError || releaseError || !freezeDate || !releaseDate) {
			scheduledMessage = undefined;
			return;
		}

		scheduledMessage = `Scheduled ${trimmed} (freeze ${freezeDate.toString()}, ship ${releaseDate.toString()}).`;
	}

	function resetForm() {
		version = 'v2.4.0';
		freezeDate = undefined;
		releaseDate = undefined;
		versionError = undefined;
		freezeError = undefined;
		releaseError = undefined;
		scheduledMessage = undefined;
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-4" onsubmit={handleSubmit} novalidate>
		<div>
			<h3 class="text-sm font-semibold text-foreground">Schedule release</h3>
			<p class="mt-0.5 text-xs text-muted-foreground">
				Lock your code freeze and target ship date before announcing the window.
			</p>
		</div>

		<Field label="Release version" required error={versionError}>
			{#snippet children(field)}
				<Input
					id={field.id}
					name="version"
					placeholder="v2.4.0"
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid || undefined}
					disabled={field.disabled}
					bind:value={version}
					oninput={() => {
						versionError = undefined;
						scheduledMessage = undefined;
					}}
				/>
			{/snippet}
		</Field>

		<div class="grid gap-4 sm:grid-cols-2">
			<Field label="Code freeze" required error={freezeError}>
				{#snippet children(field)}
					<DatePicker
						id={field.id}
						name="freezeDate"
						minValue={minDate}
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={freezeDate}
						onValueChange={() => {
							freezeError = undefined;
							scheduledMessage = undefined;
						}}
					/>
				{/snippet}
			</Field>

			<Field label="Release date" required hint="Weekdays only." error={releaseError}>
				{#snippet children(field)}
					<DatePicker
						id={field.id}
						name="releaseDate"
						minValue={freezeDate ?? minDate}
						isDateDisabled={(date) => isWeekend(date, 'en-US')}
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={releaseDate}
						onValueChange={() => {
							releaseError = undefined;
							scheduledMessage = undefined;
						}}
					/>
				{/snippet}
			</Field>
		</div>

		{#if scheduledMessage}
			<p class="font-mono text-xs font-medium tabular-nums text-pop-mint">{scheduledMessage}</p>
		{/if}

		<div class="flex items-center justify-end gap-2 border-t border-border pt-3">
			<Button variant="ghost" size="sm" onclick={resetForm}>Reset</Button>
			<Button type="submit" size="sm">Schedule release</Button>
		</div>
	</form>
</Card>
