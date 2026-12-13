<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const regionItems: RadioGroupItem[] = [
		{ value: 'us-east', label: 'US East (Virginia)' },
		{ value: 'eu-west', label: 'EU West (Frankfurt)' },
		{ value: 'ap-south', label: 'AP South (Mumbai)', disabled: true }
	];

	const policyItems: RadioGroupItem[] = [
		{ value: 'sso', label: 'SAML SSO' },
		{ value: 'scim', label: 'SCIM provisioning' }
	];

	let region = $state('us-east');
	let policy = $state('sso');
</script>

<div class="flex flex-col gap-6 sm:flex-row sm:gap-10">
	<div class="space-y-2">
		<p class="text-xs font-medium text-muted-foreground">Single option disabled</p>
		<RadioGroup items={regionItems} bind:value={region} aria-label="Deployment region" />
	</div>
	<div class="space-y-2">
		<p class="text-xs font-medium text-muted-foreground">Whole group disabled</p>
		<RadioGroup items={policyItems} bind:value={policy} disabled aria-label="Identity policy" />
	</div>
</div>
