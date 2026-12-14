<script lang="ts">
	import Textarea from '#lib/components/ui/Textarea.svelte';

	let notes = $state(
		'First line of notes.\nAdd more lines and the field grows to fit without a scrollbar.'
	);
</script>

<Textarea
	class="w-full max-w-sm"
	label="Notes"
	rows={2}
	autoResize
	bind:value={notes}
	hint="Height adjusts automatically as you type."
/>
