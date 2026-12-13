<script lang="ts">
	import { Minus, Plus, RotateCcw } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';
</script>

<div class="flex flex-wrap items-start justify-center gap-6">
	<ButtonGroup orientation="vertical" aria-label="Account sections" class="w-44">
		<Button variant="outline" class="justify-start">Profile</Button>
		<Button variant="outline" class="justify-start">Billing</Button>
		<Button variant="outline" class="justify-start">Security</Button>
	</ButtonGroup>

	<ButtonGroup orientation="vertical" aria-label="Map zoom">
		<Button variant="outline" size="icon" aria-label="Zoom in">
			<Plus class="h-4 w-4" />
		</Button>
		<Button variant="outline" size="icon" aria-label="Reset zoom">
			<RotateCcw class="h-4 w-4" />
		</Button>
		<Button variant="outline" size="icon" aria-label="Zoom out">
			<Minus class="h-4 w-4" />
		</Button>
	</ButtonGroup>
</div>
