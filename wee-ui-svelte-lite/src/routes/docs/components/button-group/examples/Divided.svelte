<script lang="ts">
	import { Bold, ChevronDown, Italic, Underline } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';
</script>

<div class="flex flex-wrap items-center justify-center gap-3">
	<ButtonGroup divided aria-label="Deploy actions">
		<Button variant="primary">Publish</Button>
		<Button variant="primary" size="icon" aria-label="More publish options">
			<ChevronDown class="h-4 w-4" />
		</Button>
	</ButtonGroup>

	<ButtonGroup divided aria-label="Save actions">
		<Button variant="secondary">Save draft</Button>
		<Button variant="secondary" size="icon" aria-label="More save options">
			<ChevronDown class="h-4 w-4" />
		</Button>
	</ButtonGroup>

	<ButtonGroup divided aria-label="Share actions">
		<Button variant="outline">Copy link</Button>
		<Button variant="outline" size="icon" aria-label="More share options">
			<ChevronDown class="h-4 w-4" />
		</Button>
	</ButtonGroup>

	<ButtonGroup divided aria-label="Text formatting">
		<Button variant="ghost" size="icon" aria-label="Bold">
			<Bold class="h-4 w-4" />
		</Button>
		<Button variant="ghost" size="icon" aria-label="Italic">
			<Italic class="h-4 w-4" />
		</Button>
		<Button variant="ghost" size="icon" aria-label="Underline">
			<Underline class="h-4 w-4" />
		</Button>
	</ButtonGroup>
</div>
