<script lang="ts">
	import Combobox, { type ComboboxItem } from '#lib/components/ui/Combobox.svelte';

	const frameworks: ComboboxItem[] = [
		{ value: 'sveltekit', label: 'SvelteKit', description: 'Full-stack Svelte framework' },
		{ value: 'astro', label: 'Astro', description: 'Content-driven web framework' },
		{ value: 'nuxt', label: 'Nuxt', description: 'Intuitive Vue framework' },
		{ value: 'next', label: 'Next.js', description: 'React app router framework' },
		{ value: 'remix', label: 'Remix', description: 'Web-standard React router' }
	];

	let framework = $state('sveltekit');
</script>

<Combobox
	class="w-full max-w-xs"
	label="Framework"
	placeholder="Search frameworks..."
	items={frameworks}
	bind:value={framework}
/>
