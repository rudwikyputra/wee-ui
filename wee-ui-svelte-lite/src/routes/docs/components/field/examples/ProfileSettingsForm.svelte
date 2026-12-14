<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Checkbox from '#lib/components/ui/Checkbox.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';
	import Textarea from '#lib/components/ui/Textarea.svelte';

	const timezones: SelectItem[] = [
		{ value: 'utc', label: 'UTC (Coordinated Universal Time)' },
		{ value: 'asia-jakarta', label: 'Asia/Jakarta (WIB, UTC+7)' },
		{ value: 'america-los_angeles', label: 'America/Los_Angeles (PT)' },
		{ value: 'europe-london', label: 'Europe/London (GMT)' }
	];

	let displayName = $state('Ada Lovelace');
	let handle = $state('ada');
	let timezone = $state('asia-jakarta');
	let bio = $state('Mathematician and systems engineer.');
	let publicProfile = $state(true);

	let nameError = $state<string | undefined>();
	let handleError = $state<string | undefined>();
	let timezoneError = $state<string | undefined>();
	let bioError = $state<string | undefined>();
	let saved = $state(false);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		nameError = displayName.trim() ? undefined : 'Display name is required.';
		handleError = /^[a-z0-9-]+$/i.test(handle.trim())
			? undefined
			: 'Use letters, numbers, and hyphens only.';
		timezoneError = timezone ? undefined : 'Select a timezone.';
		bioError = bio.length <= 160 ? undefined : 'Keep your bio within 160 characters.';

		saved = !nameError && !handleError && !timezoneError && !bioError;
	}

	function resetForm() {
		displayName = 'Ada Lovelace';
		handle = 'ada';
		timezone = 'asia-jakarta';
		bio = 'Mathematician and systems engineer.';
		publicProfile = true;
		nameError = undefined;
		handleError = undefined;
		timezoneError = undefined;
		bioError = undefined;
		saved = false;
	}
</script>

<Card class="w-full max-w-lg">
	<form class="space-y-5" onsubmit={handleSubmit} novalidate>
		<div>
			<h3 class="text-base font-semibold tracking-tight text-foreground">Profile settings</h3>
			<p class="mt-1 text-sm text-muted-foreground">
				Update how your name and workspace details appear to teammates.
			</p>
		</div>

		<div class="space-y-4">
			<Field label="Display name" required error={nameError} orientation="horizontal">
				{#snippet children(field)}
					<Input
						id={field.id}
						placeholder="Ada Lovelace"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={displayName}
						oninput={() => {
							nameError = undefined;
							saved = false;
						}}
					/>
				{/snippet}
			</Field>

			<Field
				label="Handle"
				required
				hint={`Used in mentions like @${handle || 'ada'}.`}
				error={handleError}
				orientation="horizontal"
			>
				{#snippet children(field)}
					<Input
						id={field.id}
						placeholder="ada"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={handle}
						oninput={() => {
							handleError = undefined;
							saved = false;
						}}
					/>
				{/snippet}
			</Field>

			<Field label="Timezone" required error={timezoneError} orientation="horizontal">
				{#snippet children(field)}
					<Select
						id={field.id}
						items={timezones}
						placeholder="Select a timezone..."
						aria-describedby={field.describedBy}
						disabled={field.disabled}
						bind:value={timezone}
						onValueChange={() => {
							timezoneError = undefined;
							saved = false;
						}}
					/>
				{/snippet}
			</Field>

			<Field
				label="Bio"
				optional
				hint="Shown on your member card (max 160 characters)."
				error={bioError}
				orientation="horizontal"
			>
				{#snippet children(field)}
					<Textarea
						id={field.id}
						rows={3}
						maxlength={160}
						showCount
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={bio}
						oninput={() => {
							bioError = undefined;
							saved = false;
						}}
					/>
				{/snippet}
			</Field>

			<Field
				label="Directory"
				labelClass="sm:pt-0.5"
				orientation="horizontal"
				hint="Allow teammates outside your project to view your bio."
			>
				{#snippet children(field)}
					<Checkbox
						id={field.id}
						label="Show profile in team directory"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid}
						disabled={field.disabled}
						bind:checked={publicProfile}
						onCheckedChange={() => (saved = false)}
					/>
				{/snippet}
			</Field>
		</div>

		<div class="flex items-center justify-between gap-3 border-t border-border pt-4">
			<span class="text-xs">
				{#if saved}
					<span class="font-medium text-pop-mint">Profile saved</span>
				{:else}
					<span class="text-muted-foreground">Fields marked * are required.</span>
				{/if}
			</span>
			<div class="flex items-center gap-2">
				<Button variant="ghost" size="sm" onclick={resetForm}>Reset</Button>
				<Button type="submit" size="sm">Save changes</Button>
			</div>
		</div>
	</form>
</Card>
