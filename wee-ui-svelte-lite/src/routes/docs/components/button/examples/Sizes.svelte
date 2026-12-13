<script lang="ts">
	import { Plus } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button size="sm">Small</Button>
	<Button size="md">Medium</Button>
	<Button size="lg">Large</Button>
	<Button size="icon" aria-label="Add item">
		<Plus class="h-4 w-4" />
	</Button>
</div>
