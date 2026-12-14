<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const skills: ComboboxItem[] = [
		{ value: 'svelte', label: 'Svelte 5' },
		{ value: 'typescript', label: 'TypeScript' },
		{ value: 'tailwind', label: 'Tailwind CSS' },
		{ value: 'bun', label: 'Bun' },
		{ value: 'postgres', label: 'PostgreSQL' },
		{ value: 'docker', label: 'Docker' }
	];

	let selectedSkills = $state<string[]>(['svelte', 'typescript', 'tailwind', 'bun', 'postgres']);
</script>

<div class="w-full max-w-sm space-y-2.5">
	<Combobox
		type="multiple"
		label="Required skills"
		placeholder="Select skills..."
		items={skills}
		maxTagCount={2}
		clearable
		bind:value={selectedSkills}
		hint="Shows up to 2 chips inline, with remaining selections summarized."
	/>
	<p class="text-xs text-muted-foreground">
		Total selected: <span class="font-mono tabular-nums text-foreground">
			{selectedSkills.length}
		</span>
	</p>
</div>
