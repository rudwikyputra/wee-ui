<script lang="ts">
	import { Archive, TriangleAlert } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import AlertDialog from '#lib/components/ui/AlertDialog.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<AlertDialog
		title="Archive Q3 roadmap?"
		description="Team members will still be able to read notes, but editing is locked."
		confirmLabel="Archive"
	>
		{#snippet trigger({ props })}
			<Button variant="outline" {...props}>Archive project</Button>
		{/snippet}
		{#snippet icon()}
			<Archive class="h-5 w-5" />
		{/snippet}
	</AlertDialog>

	<AlertDialog
		variant="destructive"
		title="Delete nightly snapshot?"
		description="Snapshot #482 will be removed from object storage right away."
		confirmLabel="Delete snapshot"
	>
		{#snippet trigger({ props })}
			<Button variant="destructive" {...props}>Delete snapshot</Button>
		{/snippet}
		{#snippet icon()}
			<TriangleAlert class="h-5 w-5" />
		{/snippet}
	</AlertDialog>
</div>
