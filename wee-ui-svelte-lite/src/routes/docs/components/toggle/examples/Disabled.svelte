<script lang="ts">
	import { Bold, Italic, Lock, Underline } from 'lucide-svelte';
	import Toggle from '#lib/components/ui/Toggle.svelte';
	import ToggleGroup, { type ToggleGroupItem } from '#lib/components/ui/ToggleGroup.svelte';

	const items: ToggleGroupItem[] = [
		{ value: 'bold', icon: Bold, ariaLabel: 'Bold' },
		{ value: 'italic', icon: Italic, ariaLabel: 'Italic', disabled: true },
		{ value: 'underline', icon: Underline, ariaLabel: 'Underline' }
	];

	let formats = $state(['bold']);
</script>

<div class="flex flex-wrap items-center gap-3">
	<Toggle variant="outline" disabled>
		<Lock class="h-4 w-4" />
		Locked
	</Toggle>
	<Toggle variant="outline" pressed disabled>
		<Lock class="h-4 w-4" />
		Enforced
	</Toggle>
	<ToggleGroup
		type="multiple"
		size="icon"
		{items}
		bind:value={formats}
		aria-label="Formatting with disabled option"
	/>
</div>
