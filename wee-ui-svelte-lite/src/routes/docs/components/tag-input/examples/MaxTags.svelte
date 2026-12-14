<script lang="ts">
	import TagInput from '#lib/components/ui/TagInput.svelte';

	let tags = $state(['billing', 'api']);
</script>

<TagInput
	class="w-full max-w-sm"
	label="Categories"
	maxTags={4}
	hint="Up to 4 categories."
	bind:tags
/>
