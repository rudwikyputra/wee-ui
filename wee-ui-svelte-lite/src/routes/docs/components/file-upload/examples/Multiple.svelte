<script lang="ts">
	import FileUpload from '#lib/components/ui/FileUpload.svelte';

	let files = $state<File[]>([]);
</script>

<FileUpload
	class="w-full max-w-md"
	label="Project assets"
	multiple
	accept=".png,.jpg,.svg,.pdf"
	hint="Drop multiple files or click to browse."
	bind:files
/>
