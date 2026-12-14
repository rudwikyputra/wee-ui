<script lang="ts">
	import FileUpload from '#lib/components/ui/FileUpload.svelte';

	let files = $state<File[]>([]);
	let progress = $state(65);
</script>

<div class="w-full max-w-md space-y-3">
	<FileUpload
		label="Upload with progress"
		multiple
		{progress}
		hint="Select a file to see the overall progress bar."
		bind:files
	/>
</div>
