<script lang="ts">
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const progressSteps: StepperStep[] = [
		{ id: 'plan', title: 'Plan' },
		{ id: 'payment', title: 'Payment' },
		{ id: 'confirm', title: 'Confirm' },
		{ id: 'addons', title: 'Add-ons', disabled: true }
	];

	const doneSteps: StepperStep[] = [
		{ id: 'plan', title: 'Plan' },
		{ id: 'payment', title: 'Payment' },
		{ id: 'confirm', title: 'Confirm' }
	];
</script>

<div class="w-full max-w-xl space-y-6">
	<div class="space-y-2">
		<p class="text-xs font-medium text-muted-foreground">
			Completed, active, upcoming, and disabled
		</p>
		<Stepper steps={progressSteps} currentStep={1} clickable />
	</div>
	<div class="space-y-2">
		<p class="text-xs font-medium text-muted-foreground">All steps completed</p>
		<Stepper steps={doneSteps} currentStep={doneSteps.length} />
	</div>
</div>
