<script lang="ts">
	import { Globe, Server, ShieldCheck } from 'lucide-svelte';
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const environments: ComboboxItem[] = [
		{
			value: 'production',
			label: 'Production',
			description: 'Live customer traffic across all regions.',
			icon: Globe
		},
		{
			value: 'staging',
			label: 'Staging',
			description: 'Pre-release verification environment.',
			icon: ShieldCheck
		},
		{
			value: 'preview',
			label: 'Preview',
			description: 'Ephemeral branch deployments.',
			icon: Server
		}
	];

	let environment = $state('');
</script>

<div class="w-full max-w-xs space-y-2.5">
	<Combobox
		label="Deployment target"
		placeholder="Select environment..."
		items={environments}
		bind:value={environment}
		hint="Type to filter or click an option to select."
	/>
	<p class="text-xs text-muted-foreground">
		Selected: <span class="font-mono text-foreground">{environment || 'none'}</span>
	</p>
</div>
