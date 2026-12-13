<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import CommandPalette, { type CommandItem } from '#lib/components/blocks/CommandPalette.svelte';
	import SlideOverDrawer from '#lib/components/ui/SlideOverDrawer.svelte';
	import DocsHeader from '#lib/docs/components/DocsHeader.svelte';
	import DocsSidebar from '#lib/docs/components/DocsSidebar.svelte';
	import DocsToc from '#lib/docs/components/DocsToc.svelte';
	import PrevNext from '#lib/docs/components/PrevNext.svelte';
	import { docsSections, neighbours } from '#lib/docs/nav.ts';
	import { withBase, withoutBase } from '#lib/docs/paths.ts';
	import { theme } from '#lib/stores/theme.svelte.ts';

	let { children }: { children: Snippet } = $props();

	let menuOpen = $state(false);
	let searchOpen = $state(false);

	const path = $derived(withoutBase(page.url.pathname));
	const around = $derived(neighbours(path));

	const searchItems: CommandItem[] = [
		...docsSections.flatMap((section) =>
			section.groups.flatMap((group) =>
				group.items
					.filter((item) => !item.disabled)
					.map((item) => ({
						id: item.href,
						label: item.title,
						description: item.description,
						group: section.label
					}))
			)
		),
		{ id: 'toggle-theme', label: 'Toggle light or dark', group: 'Actions', icon: 'sun' }
	];

	function handleSearchSelect(item: CommandItem) {
		if (item.id === 'toggle-theme') {
			theme.toggle();
			return;
		}
		void goto(withBase(item.id));
	}
</script>

<div class="min-h-screen bg-background text-foreground">
	<DocsHeader onOpenMenu={() => (menuOpen = true)} onOpenSearch={() => (searchOpen = true)} />

	<div class="mx-auto flex w-full max-w-[90rem]">
		<aside
			class="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-border px-4 py-8 lg:block"
		>
			<DocsSidebar />
		</aside>

		<main class="min-w-0 flex-1 px-5 py-10 sm:px-8 lg:px-12">
			<div class="mx-auto flex max-w-5xl gap-12">
				<article data-docs-content class="docs-prose min-w-0 flex-1">
					{@render children()}
					<PrevNext prev={around.prev} next={around.next} />
				</article>
				<aside class="sticky top-24 hidden h-fit w-52 shrink-0 xl:block">
					<DocsToc />
				</aside>
			</div>
		</main>
	</div>
</div>

<SlideOverDrawer bind:open={menuOpen} side="left" size="sm" title="Wee UI docs">
	<DocsSidebar onNavigate={() => (menuOpen = false)} />
</SlideOverDrawer>

<CommandPalette bind:open={searchOpen} items={searchItems} onSelect={handleSearchSelect} />

<style>
	.docs-prose :global(:where(h1):not(:where(.not-prose *))) {
		margin-bottom: 1rem;
		font-size: 1.875rem;
		line-height: 2.25rem;
		font-weight: 600;
		letter-spacing: -0.025em;
	}

	.docs-prose :global(:where(h2):not(:where(.not-prose *))) {
		margin-top: 3rem;
		margin-bottom: 1rem;
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--border);
		font-size: 1.375rem;
		line-height: 1.75rem;
		font-weight: 600;
		letter-spacing: -0.02em;
		scroll-margin-top: 5rem;
	}

	.docs-prose :global(:where(h3):not(:where(.not-prose *))) {
		margin-top: 2rem;
		margin-bottom: 0.75rem;
		font-size: 1.0625rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		scroll-margin-top: 5rem;
	}

	.docs-prose :global(:where(p, ul, ol):not(:where(.not-prose *))) {
		margin-top: 0.875rem;
		margin-bottom: 0.875rem;
		color: color-mix(in oklab, var(--foreground) 82%, var(--muted-foreground));
		line-height: 1.75;
	}

	.docs-prose :global(:where(ul):not(:where(.not-prose *))) {
		list-style: disc;
		padding-left: 1.25rem;
	}

	.docs-prose :global(:where(ol):not(:where(.not-prose *))) {
		list-style: decimal;
		padding-left: 1.25rem;
	}

	.docs-prose :global(:where(li):not(:where(.not-prose *))) {
		margin: 0.25rem 0;
	}

	.docs-prose :global(:where(li)::marker) {
		color: var(--muted-foreground);
	}

	.docs-prose :global(:where(a):not(:where(.not-prose *))) {
		color: var(--primary);
		font-weight: 500;
		text-underline-offset: 3px;
	}

	.docs-prose :global(:where(a):not(:where(.not-prose *)):hover) {
		text-decoration: underline;
	}

	.docs-prose :global(:where(:not(pre) > code):not(:where(.not-prose *))) {
		border: 1px solid var(--border);
		border-radius: 0.375rem;
		background: var(--surface-subtle);
		padding: 0.1rem 0.35rem;
		font-family: var(--font-mono);
		font-size: 0.85em;
	}

	.docs-prose :global(:where(strong):not(:where(.not-prose *))) {
		color: var(--foreground);
		font-weight: 600;
	}

	.docs-prose :global(:where(table):not(:where(.not-prose *))) {
		width: 100%;
		margin: 1.25rem 0;
		border-collapse: collapse;
		font-size: 0.875rem;
	}

	.docs-prose :global(:where(th, td):not(:where(.not-prose *))) {
		border-bottom: 1px solid var(--border);
		padding: 0.6rem 0.75rem;
		text-align: left;
		vertical-align: top;
	}

	.docs-prose :global(:where(th):not(:where(.not-prose *))) {
		color: var(--muted-foreground);
		font-weight: 500;
	}

	.docs-prose :global(:where(blockquote):not(:where(.not-prose *))) {
		margin: 1.25rem 0;
		border-left: 3px solid var(--primary);
		border-radius: 0 0.5rem 0.5rem 0;
		background: color-mix(in oklab, var(--primary) 6%, transparent);
		padding: 0.75rem 1rem;
	}

	.docs-prose :global(:where(blockquote p):not(:where(.not-prose *))) {
		margin: 0;
	}
</style>
