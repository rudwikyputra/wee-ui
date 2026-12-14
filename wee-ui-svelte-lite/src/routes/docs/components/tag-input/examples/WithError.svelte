<script lang="ts">
	import TagInput from '#lib/components/ui/TagInput.svelte';

	let tags = $state<string[]>([]);
</script>

<TagInput
	class="w-full max-w-sm"
	label="Allowed domains"
	error="Add at least one domain before saving."
	bind:tags
/>
