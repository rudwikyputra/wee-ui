<script lang="ts">
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const steps: StepperStep[] = [
		{ id: 'details', title: 'Details' },
		{ id: 'team', title: 'Team' },
		{ id: 'review', title: 'Review' }
	];
</script>

<Stepper {steps} currentStep={1} class="max-w-lg" />
