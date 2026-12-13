<script lang="ts">
	import { Download, Send } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
</script>

<div class="flex flex-wrap items-center gap-2">
	<Button>
		<Send class="h-4 w-4" />
		Send invoice
	</Button>
	<Button variant="outline">
		Export
		<Download class="h-4 w-4" />
	</Button>
</div>
