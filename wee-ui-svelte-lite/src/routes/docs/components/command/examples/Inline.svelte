<script lang="ts">
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';

	let lastCommand = $state('');

	const items: CommandEntry[] = [
		{
			id: 'acme',
			label: 'Acme Analytics',
			description: 'Production workspace · 14 members',
			keywords: ['prod', 'main']
		},
		{
			id: 'northstar',
			label: 'Northstar Studio',
			description: 'Design agency · 8 members',
			badge: 'Active'
		},
		{
			id: 'sandbox',
			label: 'Wee UI Sandbox',
			description: 'Staging environment · 3 members',
			keywords: ['test', 'staging']
		}
	];
</script>

<div class="flex w-full max-w-lg flex-col items-center gap-3">
	<Command
		{items}
		showFooter={false}
		placeholder="Switch workspace..."
		onSelect={(item) => (lastCommand = item.label)}
	/>

	{#if lastCommand}
		<p class="text-xs text-muted-foreground">
			Switched to <span class="font-medium text-foreground">{lastCommand}</span>
		</p>
	{/if}
</div>
