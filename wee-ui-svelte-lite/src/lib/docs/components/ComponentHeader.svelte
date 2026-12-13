<script lang="ts">
	import { ExternalLink } from 'lucide-svelte';
	import GithubIcon from './GithubIcon.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { sourceUrl } from '../paths.ts';
	import { componentCategories, type ComponentMeta } from '../types.ts';

	let { meta }: { meta: ComponentMeta } = $props();

	const categoryLabel = $derived(
		componentCategories.find((category) => category.id === meta.category)?.label ?? ''
	);
</script>

<header class="not-prose mb-8 space-y-4 border-b border-border pb-8">
	<p class="text-xs font-medium tracking-wide text-muted-foreground">
		Components <span class="text-border">/</span>
		{categoryLabel}
	</p>
	<div class="flex flex-wrap items-center gap-3">
		<h1 class="text-3xl font-semibold tracking-tight text-foreground">{meta.title}</h1>
		{#if meta.tier === 'pro'}
			<Badge variant="amber">Pro</Badge>
		{:else}
			<Badge variant="mint">Lite</Badge>
		{/if}
	</div>
	<p class="max-w-2xl text-base text-muted-foreground">{meta.description}</p>
	<div class="flex flex-wrap gap-2">
		<a
			href={sourceUrl(meta.source)}
			target="_blank"
			rel="noreferrer"
			class="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
		>
			<GithubIcon class="h-3.5 w-3.5" /> Source
		</a>
		{#if meta.bitsUi}
			<a
				href={meta.bitsUi}
				target="_blank"
				rel="noreferrer"
				class="inline-flex h-7 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
			>
				Bits UI docs <ExternalLink class="h-3 w-3" />
			</a>
		{/if}
	</div>
</header>
