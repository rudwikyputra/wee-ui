<script lang="ts">
	import { Bold, Italic, Underline } from 'lucide-svelte';
	import ToggleGroup, { type ToggleGroupItem } from '#lib/components/ui/ToggleGroup.svelte';

	const formats: ToggleGroupItem[] = [
		{ value: 'bold', label: 'Bold', icon: Bold },
		{ value: 'italic', label: 'Italic', icon: Italic },
		{ value: 'underline', label: 'Underline', icon: Underline }
	];

	let activeFormats = $state(['bold']);
</script>

<div class="flex flex-col items-center gap-3">
	<ToggleGroup
		type="multiple"
		items={formats}
		bind:value={activeFormats}
		aria-label="Text formatting"
	/>
	<p class="text-xs text-muted-foreground">
		Active:
		<span class="font-mono text-foreground">
			{activeFormats.length > 0 ? activeFormats.join(', ') : 'none'}
		</span>
	</p>
</div>
