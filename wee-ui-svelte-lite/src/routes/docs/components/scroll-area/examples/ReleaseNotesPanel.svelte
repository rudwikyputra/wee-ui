<script lang="ts">
	import Badge, { type BadgeVariant } from '#lib/components/ui/Badge.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';
	import Separator from '#lib/components/ui/Separator.svelte';

	type ReleaseEntry = {
		version: string;
		date: string;
		tag: string;
		variant: BadgeVariant;
		summary: string;
		highlights: string[];
	};

	const releases: ReleaseEntry[] = [
		{
			version: 'v2.4.0',
			date: '2026-12-10',
			tag: 'New',
			variant: 'mint',
			summary: 'Added ScrollArea primitive and refined hairline border contrast in dark mode.',
			highlights: [
				'Custom vertical, horizontal, and dual-axis scrollbars powered by Bits UI',
				'Consistent corner sizing when both axes overflow'
			]
		},
		{
			version: 'v2.3.2',
			date: '2026-11-28',
			tag: 'Improved',
			variant: 'sky',
			summary: 'Reduced layout shift on initial table render and updated focus ring offsets.',
			highlights: [
				'Added tabular-nums defaults across numeric cells',
				'Improved keyboard navigation inside nested tabs'
			]
		},
		{
			version: 'v2.3.1',
			date: '2026-11-14',
			tag: 'Fixed',
			variant: 'amber',
			summary: 'Resolved dialog focus restoration when triggered from a slide-over drawer.',
			highlights: [
				'Preserved trigger focus across nested overlays',
				'Corrected border radius inheritance on nested cards'
			]
		},
		{
			version: 'v2.3.0',
			date: '2026-10-30',
			tag: 'New',
			variant: 'violet',
			summary: 'Introduced Collapsible and Accordion components with smooth slide transitions.',
			highlights: [
				'Support for single and multiple open accordion items',
				'Full ARIA disclosure attributes out of the box'
			]
		}
	];
</script>

<Card padding="none" class="w-full max-w-md overflow-hidden">
	<div class="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
		<div>
			<h3 class="text-sm font-semibold text-foreground">Release notes</h3>
			<p class="mt-0.5 text-xs text-muted-foreground">Latest package updates and fixes.</p>
		</div>
		<Badge variant="violet" class="font-mono tabular-nums">v2.4.0</Badge>
	</div>
	<ScrollArea class="h-72">
		<div class="p-5">
			{#each releases as release, index (release.version)}
				{#if index > 0}
					<Separator class="my-5" />
				{/if}
				<div class="space-y-2.5">
					<div class="flex items-center justify-between gap-2">
						<div class="flex items-center gap-2">
							<span class="font-mono text-sm font-semibold text-foreground tabular-nums">
								{release.version}
							</span>
							<Badge variant={release.variant}>{release.tag}</Badge>
						</div>
						<span class="font-mono text-xs text-muted-foreground tabular-nums">
							{release.date}
						</span>
					</div>
					<p class="text-xs leading-relaxed text-muted-foreground">{release.summary}</p>
					<ul class="list-disc space-y-1 pl-4 text-xs text-foreground marker:text-border">
						{#each release.highlights as point (point)}
							<li>{point}</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</ScrollArea>
</Card>
