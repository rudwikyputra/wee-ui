<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const frameworks: ComboboxItem[] = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'next', label: 'Next.js' }
	];

	let framework = $state('sveltekit');
	let stack = $state<string[]>(['sveltekit', 'astro']);
</script>

<div class="w-full max-w-sm space-y-4">
	<Combobox
		label="Primary framework"
		placeholder="Select framework..."
		items={frameworks}
		clearable
		bind:value={framework}
		hint="Click the clear button to reset the selection."
	/>

	<Combobox
		type="multiple"
		label="Supported frameworks"
		placeholder="Select frameworks..."
		items={frameworks}
		clearable
		bind:value={stack}
	/>
</div>
