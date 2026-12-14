<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import CheckboxGroup, { type CheckboxOption } from '#lib/components/ui/CheckboxGroup.svelte';

	const options: CheckboxOption[] = [
		{
			value: 'mentions',
			label: 'Direct mentions',
			description: 'Notify when someone tags you in a comment or review.'
		},
		{
			value: 'deploys',
			label: 'Deployments',
			description: 'Alert when a production build finishes or fails.'
		},
		{
			value: 'digest',
			label: 'Weekly digest',
			description: 'Summary of workspace activity sent every Monday.'
		},
		{
			value: 'billing',
			label: 'Security & billing',
			description: 'Required account alerts cannot be turned off.',
			disabled: true
		}
	];

	let enabled = $state(['mentions', 'deploys', 'billing']);
	let saved = $state(false);

	function save(event: SubmitEvent) {
		event.preventDefault();
		saved = true;
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-5" onsubmit={save}>
		<div>
			<h3 class="text-base font-semibold tracking-tight text-foreground">Notifications</h3>
			<p class="mt-1 text-sm text-muted-foreground">Choose which updates land in your inbox.</p>
		</div>

		<CheckboxGroup
			label="Email alerts"
			items={options}
			bind:value={enabled}
			onValueChange={() => (saved = false)}
		/>

		<div class="flex items-center justify-between gap-3 border-t border-border pt-4">
			<span class="text-xs text-muted-foreground">
				{#if saved}
					Preferences saved.
				{:else}
					<span class="font-mono tabular-nums">{enabled.length}</span> active
				{/if}
			</span>
			<div class="flex items-center gap-2">
				<Button
					variant="ghost"
					size="sm"
					onclick={() => {
						enabled = ['billing'];
						saved = false;
					}}
				>
					Reset
				</Button>
				<Button type="submit" size="sm">Save preferences</Button>
			</div>
		</div>
	</form>
</Card>
