<script lang="ts">
	import { Code2, Palette, Shield, Terminal } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';
	import Field from '#lib/components/ui/Field.svelte';

	const teammates: ComboboxItem[] = [
		{
			value: 'nadia',
			label: 'Nadia Putri',
			description: 'Frontend & Accessibility',
			icon: Palette
		},
		{
			value: 'raka',
			label: 'Raka Pratama',
			description: 'API & Data Pipelines',
			icon: Terminal
		},
		{
			value: 'siti',
			label: 'Siti Rahma',
			description: 'Security & Auth',
			icon: Shield
		},
		{
			value: 'bima',
			label: 'Bima Wijaya',
			description: 'SvelteKit Core',
			icon: Code2
		}
	];

	const milestones: ComboboxItem[] = [
		{ value: 'v1.2', label: 'v1.2 — Forms & Overlays' },
		{ value: 'v1.3', label: 'v1.3 — Data Tables' },
		{ value: 'v1.4', label: 'v1.4 — Charts & Telemetry' }
	];

	let assignees = $state<string[]>(['nadia']);
	let milestone = $state('v1.2');
	let assigneesError = $state<string | undefined>();
	let milestoneError = $state<string | undefined>();
	let savedMessage = $state<string | undefined>();

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		assigneesError = assignees.length > 0 ? undefined : 'Assign at least one reviewer.';
		milestoneError = milestone ? undefined : 'Choose a target milestone.';

		if (assigneesError || milestoneError) {
			savedMessage = undefined;
			return;
		}

		const names = assignees
			.map((id) => teammates.find((member) => member.value === id)?.label ?? id)
			.join(', ');
		savedMessage = `Assigned ${names} to ${milestone}.`;
	}

	function handleReset() {
		assignees = ['nadia'];
		milestone = 'v1.2';
		assigneesError = undefined;
		milestoneError = undefined;
		savedMessage = undefined;
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-4" onsubmit={handleSubmit} novalidate>
		<div class="flex items-start justify-between gap-3">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Assign sprint issue</h3>
				<p class="mt-0.5 text-xs text-muted-foreground">
					Route <span class="font-mono text-foreground">#56 Combobox</span> to reviewers and a release
					milestone.
				</p>
			</div>
		</div>

		<Field
			label="Reviewers"
			required
			error={assigneesError}
			hint="Select one or more teammates to notify."
		>
			{#snippet children(field)}
				<Combobox
					id={field.id}
					type="multiple"
					name="assignees"
					items={teammates}
					placeholder="Select reviewers..."
					searchPlaceholder="Filter teammates..."
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid || undefined}
					disabled={field.disabled}
					bind:value={assignees}
					onValueChange={() => {
						assigneesError = undefined;
						savedMessage = undefined;
					}}
				/>
			{/snippet}
		</Field>

		<Field label="Milestone" required error={milestoneError}>
			{#snippet children(field)}
				<Combobox
					id={field.id}
					name="milestone"
					items={milestones}
					placeholder="Choose milestone..."
					aria-describedby={field.describedBy}
					aria-invalid={field.invalid || undefined}
					disabled={field.disabled}
					bind:value={milestone}
					onValueChange={() => {
						milestoneError = undefined;
						savedMessage = undefined;
					}}
				/>
			{/snippet}
		</Field>

		{#if savedMessage}
			<p class="text-xs font-medium text-pop-mint">{savedMessage}</p>
		{/if}

		<div class="flex items-center justify-end gap-2 pt-1">
			<Button variant="ghost" size="sm" onclick={handleReset}>Reset</Button>
			<Button type="submit" size="sm">Save assignment</Button>
		</div>
	</form>
</Card>
