<script lang="ts">
	import { Slash } from 'lucide-svelte';
	import Breadcrumb, { type BreadcrumbItem } from '#lib/components/ui/Breadcrumb.svelte';

	const items: BreadcrumbItem[] = [
		{ label: 'Docs', href: '#' },
		{ label: 'Navigation', href: '#' },
		{ label: 'Breadcrumb' }
	];
</script>

<div class="flex flex-col items-start gap-4">
	<Breadcrumb {items} separator="/" />

	<Breadcrumb {items}>
		{#snippet separator()}
			<Slash class="h-3.5 w-3.5 -rotate-12 text-muted-foreground/60" />
		{/snippet}
	</Breadcrumb>
</div>
