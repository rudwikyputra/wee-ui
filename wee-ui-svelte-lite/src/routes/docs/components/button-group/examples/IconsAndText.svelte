<script lang="ts">
	import { ChevronLeft, ChevronRight, Copy, Download, GitBranch, RefreshCw } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';
</script>

<div class="flex flex-wrap items-center justify-center gap-3">
	<ButtonGroup aria-label="Branch controls">
		<Button variant="outline" size="icon" aria-label="Previous commit">
			<ChevronLeft class="h-4 w-4" />
		</Button>
		<Button variant="outline">
			<GitBranch class="h-4 w-4" />
			main
		</Button>
		<Button variant="outline" size="icon" aria-label="Copy branch name">
			<Copy class="h-4 w-4" />
		</Button>
		<Button variant="outline" size="icon" aria-label="Next commit">
			<ChevronRight class="h-4 w-4" />
		</Button>
	</ButtonGroup>

	<ButtonGroup aria-label="Sync and export">
		<Button variant="secondary">
			<RefreshCw class="h-4 w-4" />
			Sync
		</Button>
		<Button variant="secondary">
			<Download class="h-4 w-4" />
			Export
		</Button>
	</ButtonGroup>
</div>
