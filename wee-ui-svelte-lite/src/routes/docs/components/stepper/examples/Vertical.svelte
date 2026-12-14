<script lang="ts">
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const steps: StepperStep[] = [
		{
			id: 'account',
			title: 'Create account',
			description: 'Verify your work email and choose a password.'
		},
		{
			id: 'workspace',
			title: 'Configure workspace',
			description: 'Set your project name, region, and default branch.'
		},
		{
			id: 'deploy',
			title: 'Deploy first preview',
			description: 'Connect a repository and trigger your initial build.'
		}
	];

	let currentStep = $state(1);
</script>

<Stepper {steps} bind:currentStep orientation="vertical" clickable class="max-w-sm" />
