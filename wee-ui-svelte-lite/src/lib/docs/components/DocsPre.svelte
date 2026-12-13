<script lang="ts">
	import type { Snippet } from 'svelte';
	import CodeBlock from '#lib/components/ui/CodeBlock.svelte';

	// mdsvex renders every ``` fence through this component (see #lib/docs/markdown.ts).
	// It also passes `meta` (text after the language); it is not used yet.
	type Props = {
		code?: string;
		lang?: string;
		title?: string;
		children?: Snippet;
	};

	let { code = '', lang, title, children }: Props = $props();
</script>

<CodeBlock {code} {lang} {title} {children} class="not-prose my-5" />
