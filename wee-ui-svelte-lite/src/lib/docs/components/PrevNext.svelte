<script lang="ts">
	import { ArrowLeft, ArrowRight } from 'lucide-svelte';
	import { withBase } from '../paths.ts';
	import type { DocsLink } from '../types.ts';

	let { prev, next }: { prev?: DocsLink; next?: DocsLink } = $props();
</script>

{#if prev || next}
	<nav
		aria-label="Previous and next page"
		class="not-prose mt-16 grid gap-3 border-t border-border pt-8 sm:grid-cols-2"
	>
		{#if prev}
			<a
				href={withBase(prev.href)}
				class="group flex flex-col gap-1 rounded-xl border border-border bg-surface p-4 transition-all duration-150 hover:border-primary/40 active:scale-[0.98]"
			>
				<span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
					<ArrowLeft class="h-3 w-3" /> Previous
				</span>
				<span class="text-sm font-semibold text-foreground group-hover:text-primary">
					{prev.title}
				</span>
			</a>
		{:else}
			<span class="hidden sm:block"></span>
		{/if}
		{#if next}
			<a
				href={withBase(next.href)}
				class="group flex flex-col items-end gap-1 rounded-xl border border-border bg-surface p-4 text-right transition-all duration-150 hover:border-primary/40 active:scale-[0.98]"
			>
				<span class="inline-flex items-center gap-1 text-xs text-muted-foreground">
					Next <ArrowRight class="h-3 w-3" />
				</span>
				<span class="text-sm font-semibold text-foreground group-hover:text-primary">
					{next.title}
				</span>
			</a>
		{/if}
	</nav>
{/if}
