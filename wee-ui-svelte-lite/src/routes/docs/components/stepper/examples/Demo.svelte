<script lang="ts">
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const steps: StepperStep[] = [
		{ id: 'account', title: 'Account' },
		{ id: 'workspace', title: 'Workspace' },
		{ id: 'billing', title: 'Billing' }
	];

	let currentStep = $state(1);
</script>

<Stepper {steps} bind:currentStep clickable class="max-w-lg" />
