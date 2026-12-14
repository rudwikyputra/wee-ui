<script lang="ts">
	import type { Snippet } from 'svelte';
	import favicon from '#lib/assets/favicon.svg';
	import { withBase } from '#lib/docs/paths.ts';
	import { theme } from '#lib/stores/theme.svelte.ts';
	import '../app.css';

	let { children }: { children: Snippet } = $props();

	$effect(() => {
		return theme.init();
	});
</script>

<svelte:head>
	<title>Wee UI — Tiny footprint, big personality</title>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="icon" href={withBase('/favicon.ico')} sizes="any" />
	<link rel="apple-touch-icon" href={withBase('/apple-touch-icon.png')} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

{@render children()}
