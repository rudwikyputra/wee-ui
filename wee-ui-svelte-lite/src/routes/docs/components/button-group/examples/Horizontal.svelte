<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';
</script>

<div class="flex flex-col items-center gap-3">
	<ButtonGroup aria-label="Clipboard actions">
		<Button variant="outline">Cut</Button>
		<Button variant="outline">Copy</Button>
		<Button variant="outline">Paste</Button>
	</ButtonGroup>

	<ButtonGroup aria-label="Pagination">
		<Button variant="secondary" size="sm">Previous</Button>
		<Button variant="secondary" size="sm">1</Button>
		<Button variant="secondary" size="sm">2</Button>
		<Button variant="secondary" size="sm">Next</Button>
	</ButtonGroup>
</div>
