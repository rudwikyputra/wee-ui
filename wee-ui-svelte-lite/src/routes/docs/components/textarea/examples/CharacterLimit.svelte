<script lang="ts">
	import Textarea from '#lib/components/ui/Textarea.svelte';

	let summary = $state('Small, composable Svelte 5 components with a warm paper palette.');
</script>

<Textarea
	class="w-full max-w-sm"
	label="Summary"
	maxlength={160}
	showCount
	bind:value={summary}
	hint="Keep it short for social previews."
/>
