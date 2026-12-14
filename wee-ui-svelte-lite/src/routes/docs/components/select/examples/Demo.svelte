<script lang="ts">
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const items: SelectItem[] = [
		{ value: 'sveltekit', label: 'SvelteKit' },
		{ value: 'astro', label: 'Astro' },
		{ value: 'nuxt', label: 'Nuxt' },
		{ value: 'next', label: 'Next.js' }
	];

	let framework = $state('');
</script>

<Select
	class="w-full max-w-xs"
	label="Framework"
	placeholder="Choose a framework..."
	{items}
	bind:value={framework}
/>
