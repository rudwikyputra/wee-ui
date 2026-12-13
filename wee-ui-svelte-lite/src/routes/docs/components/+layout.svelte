<script lang="ts">
	import type { Snippet } from 'svelte';
	import { page } from '$app/state';
	import ComponentHeader from '#lib/docs/components/ComponentHeader.svelte';
	import { findComponentMeta } from '#lib/docs/nav.ts';

	let { children }: { children: Snippet } = $props();

	// The last segment of /docs/components/<slug> picks the meta.ts next to the page.
	const slug = $derived(page.route.id?.split('/').pop() ?? '');
	const meta = $derived(findComponentMeta(slug));
</script>

<svelte:head>
	{#if meta}
		<title>{meta.title} · Wee UI</title>
		<meta name="description" content={meta.description} />
	{/if}
</svelte:head>

{#if meta}
	<ComponentHeader {meta} />
{/if}

{@render children()}
