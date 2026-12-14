<script lang="ts">
	import Stepper, { type StepperStep } from '#lib/components/ui/Stepper.svelte';

	const steps: StepperStep[] = [
		{ id: 'profile', title: 'Profile', description: 'Name and avatar' },
		{ id: 'members', title: 'Members', description: 'Invite your team', optional: true },
		{ id: 'launch', title: 'Launch', description: 'Publish workspace' }
	];

	let currentStep = $state(1);
</script>

<Stepper {steps} bind:currentStep clickable class="max-w-xl" />
