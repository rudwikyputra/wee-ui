<script lang="ts">
	import { Check, Copy, House, Layers } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Breadcrumb, { type BreadcrumbItem } from '#lib/components/ui/Breadcrumb.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';

	const categories = ['Navigation', 'Forms & Input', 'Data Display'] as const;
	let category = $state<(typeof categories)[number]>('Navigation');
	let copied = $state(false);

	const items: BreadcrumbItem[] = $derived([
		{ label: 'Docs', href: '#', icon: House },
		{ label: 'Components', href: '#' },
		{
			label: category,
			icon: Layers,
			menuItems: categories.map((entry) => ({
				label: entry,
				onSelect: () => {
					category = entry;
				}
			}))
		},
		{ label: 'Breadcrumb' }
	]);

	function handleCopy() {
		copied = true;
		setTimeout(() => {
			copied = false;
		}, 1500);
	}
</script>

<Card class="w-full max-w-2xl" padding="md">
	<div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
		<div class="min-w-0 space-y-2">
			<Breadcrumb {items} />
			<div class="flex flex-wrap items-center gap-2.5">
				<h3 class="text-lg font-semibold tracking-tight text-foreground">Breadcrumb</h3>
				<Badge variant="mint" dot>Lite</Badge>
				<Badge variant="violet" class="font-mono tabular-nums">v0.1.0</Badge>
			</div>
			<p class="text-sm text-muted-foreground">
				Show page hierarchy with custom separators, collapsible paths, and section menus.
			</p>
		</div>
		<div class="flex shrink-0 items-center gap-2">
			<Button variant="outline" size="sm" onclick={handleCopy}>
				{#if copied}
					<Check class="h-3.5 w-3.5 text-pop-mint" />
					Copied
				{:else}
					<Copy class="h-3.5 w-3.5" />
					Copy import
				{/if}
			</Button>
			<Button size="sm">Install</Button>
		</div>
	</div>
</Card>
