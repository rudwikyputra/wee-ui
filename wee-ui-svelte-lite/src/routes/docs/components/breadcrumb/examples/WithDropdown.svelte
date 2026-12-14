<script lang="ts">
	import Breadcrumb, { type BreadcrumbItem } from '#lib/components/ui/Breadcrumb.svelte';

	const sections = ['Components', 'Blocks', 'Tokens'] as const;
	let activeSection = $state<(typeof sections)[number]>('Components');

	const items: BreadcrumbItem[] = $derived([
		{ label: 'Docs', href: '#' },
		{
			label: activeSection,
			menuItems: sections.map((section) => ({
				label: section,
				onSelect: () => {
					activeSection = section;
				}
			}))
		},
		{ label: 'Breadcrumb' }
	]);
</script>

<div class="flex flex-col items-start gap-2.5">
	<Breadcrumb {items} />
	<p class="text-xs text-muted-foreground">
		Section: <span class="font-medium text-foreground">{activeSection}</span>
	</p>
</div>
