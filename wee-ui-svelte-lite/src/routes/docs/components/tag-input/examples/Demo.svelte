<script lang="ts">
	import TagInput from '#lib/components/ui/TagInput.svelte';

	let tags = $state(['svelte', 'tailwindcss', 'saas']);
</script>

<TagInput
	class="w-full max-w-sm"
	label="Project tags"
	hint="Press Enter or comma to add a tag."
	bind:tags
/>
