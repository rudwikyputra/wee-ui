<script lang="ts">
	import Textarea from '#lib/components/ui/Textarea.svelte';
</script>

<Textarea
	class="w-full max-w-sm"
	label="Rejection reason"
	value="Too short."
	error="Please include at least 20 characters explaining what to fix."
/>
