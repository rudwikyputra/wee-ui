<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import Card from '#lib/components/ui/Card.svelte';
</script>

<a
	href="#hoverable"
	class="block w-full max-w-sm rounded-xl focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
>
	<Card hoverable>
		<div class="flex items-center justify-between">
			<h3 class="text-sm font-semibold">Read the changelog</h3>
			<ArrowUpRight class="h-4 w-4 text-muted-foreground" />
		</div>
		<p class="mt-1 text-xs text-muted-foreground">See what shipped in the latest release.</p>
	</Card>
</a>
