<script lang="ts">
	import { Check } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const steps: StepperStep[] = [
		{ id: 'workspace', title: 'Workspace', description: 'Name and URL' },
		{ id: 'invite', title: 'Invite team', description: 'Add collaborators', optional: true },
		{ id: 'review', title: 'Review', description: 'Confirm setup' }
	];

	let currentStep = $state(0);
	let workspaceName = $state('Acme Studio');
	let workspaceSlug = $state('acme-studio');
	let inviteEmail = $state('maya@acme.dev');

	const isComplete = $derived(currentStep >= steps.length);
	const isLastStep = $derived(currentStep === steps.length - 1);

	function back() {
		currentStep = Math.max(0, currentStep - 1);
	}

	function next() {
		currentStep = Math.min(steps.length, currentStep + 1);
	}

	function reset() {
		currentStep = 0;
	}
</script>

<Card padding="lg" class="w-full max-w-xl">
	<Stepper {steps} {currentStep} />

	<div class="mt-6 border-t border-border pt-5">
		{#if currentStep === 0}
			<div class="space-y-4">
				<Input label="Workspace name" bind:value={workspaceName} placeholder="Acme Studio" />
				<Input
					label="Workspace URL"
					bind:value={workspaceSlug}
					placeholder="acme-studio"
					hint="app.weeui.dev/{workspaceSlug || 'workspace'}"
				/>
			</div>
		{:else if currentStep === 1}
			<div class="space-y-2">
				<Input
					label="Teammate email"
					type="email"
					bind:value={inviteEmail}
					placeholder="teammate@company.com"
					hint="Optional. You can invite teammates later from workspace settings."
				/>
			</div>
		{:else if currentStep === 2}
			<div class="space-y-2.5 rounded-lg border border-border bg-surface-subtle p-4 text-sm">
				<div class="flex items-center justify-between gap-4">
					<span class="text-muted-foreground">Workspace</span>
					<span class="font-medium text-foreground">{workspaceName || 'Untitled'}</span>
				</div>
				<div class="flex items-center justify-between gap-4">
					<span class="text-muted-foreground">URL</span>
					<span class="font-mono text-xs text-foreground">
						app.weeui.dev/{workspaceSlug || 'workspace'}
					</span>
				</div>
				<div class="flex items-center justify-between gap-4">
					<span class="text-muted-foreground">Teammate</span>
					<span class="text-foreground">{inviteEmail || 'Skipped'}</span>
				</div>
			</div>
		{:else}
			<div class="flex items-center gap-3 rounded-lg border border-border bg-surface-subtle p-4">
				<span
					class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-pop-mint/15 text-pop-mint"
				>
					<Check class="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
				</span>
				<div>
					<p class="text-sm font-semibold text-foreground">Workspace ready</p>
					<p class="text-xs text-muted-foreground">
						{workspaceName || 'Your workspace'} has been created and configured.
					</p>
				</div>
			</div>
		{/if}
	</div>

	<div class="mt-6 flex items-center justify-between border-t border-border pt-4">
		<span class="font-mono text-xs text-muted-foreground tabular-nums">
			{#if isComplete}
				Completed
			{:else}
				Step {currentStep + 1} of {steps.length}
			{/if}
		</span>
		<div class="flex items-center gap-2">
			{#if isComplete}
				<Button variant="outline" size="sm" onclick={reset}>Start over</Button>
			{:else}
				<Button variant="outline" size="sm" disabled={currentStep === 0} onclick={back}>
					Back
				</Button>
				<Button variant="primary" size="sm" onclick={next}>
					{isLastStep ? 'Complete' : 'Continue'}
				</Button>
			{/if}
		</div>
	</div>
</Card>
