<script lang="ts">
	import FileUpload from '#lib/components/ui/FileUpload.svelte';

	let files = $state<File[]>([]);
</script>

<FileUpload
	class="w-full max-w-md"
	label="Attachment"
	accept="image/*,.pdf"
	maxSize={5 * 1024 * 1024}
	hint="PNG, JPG, or PDF up to 5 MB."
	bind:files
/>
