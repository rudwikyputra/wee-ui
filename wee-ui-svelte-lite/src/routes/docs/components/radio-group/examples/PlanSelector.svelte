<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const plans: RadioGroupItem[] = [
		{
			value: 'starter',
			label: 'Starter · $0/mo',
			description: 'Up to 3 projects and 1 team member.'
		},
		{
			value: 'pro',
			label: 'Pro · $19/mo',
			badge: 'Popular',
			description: 'Unlimited projects, analytics and priority support.'
		},
		{
			value: 'team',
			label: 'Team · $49/mo',
			description: 'Role-based permissions, audit logs and SSO.'
		}
	];

	let selected = $state('pro');
	let saved = $state('');

	const currentPlan = $derived(plans.find((plan) => plan.value === selected) ?? plans[0]);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		saved = currentPlan.label;
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-4" onsubmit={handleSubmit}>
		<div>
			<h3 class="text-sm font-semibold text-foreground">Choose your plan</h3>
			<p class="mt-1 text-xs text-muted-foreground">Switch or cancel at any time.</p>
		</div>

		<RadioGroup
			items={plans}
			bind:value={selected}
			variant="card"
			name="plan"
			aria-label="Subscription plan"
			onValueChange={() => (saved = '')}
		/>

		<div class="flex items-center justify-between gap-3 pt-1">
			<p class="text-xs text-muted-foreground">
				{#if saved}
					Saved <span class="font-medium text-foreground">{saved}</span>.
				{:else}
					Selected: <span class="font-medium text-foreground">{currentPlan.label}</span>
				{/if}
			</p>
			<Button type="submit" size="sm">Continue</Button>
		</div>
	</form>
</Card>
