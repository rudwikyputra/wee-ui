<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { tick } from 'svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Heading = { id: string; text: string; level: number };

	/** CSS selector of the element that holds the page content. */
	let { container = '[data-docs-content]' }: { container?: string } = $props();

	let headings = $state<Heading[]>([]);
	let activeId = $state('');
	let observer: IntersectionObserver | undefined;

	async function collect() {
		await tick();
		const root = document.querySelector(container);
		if (!root) return;
		const nodes = Array.from(root.querySelectorAll<HTMLElement>('h2[id], h3[id]'));
		headings = nodes.map((node) => ({
			id: node.id,
			text: node.textContent?.trim() ?? '',
			level: node.tagName === 'H3' ? 3 : 2
		}));

		observer?.disconnect();
		observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.find((entry) => entry.isIntersecting);
				if (visible) activeId = visible.target.id;
			},
			{ rootMargin: '-80px 0px -70% 0px' }
		);
		nodes.forEach((node) => observer?.observe(node));
	}

	afterNavigate(() => {
		void collect();
	});

	$effect(() => () => observer?.disconnect());
</script>

{#if headings.length > 0}
	<nav aria-label="On this page" class="space-y-2 text-sm">
		<p class="text-xs font-semibold tracking-tight text-foreground">On this page</p>
		<ul class="space-y-1 border-l border-border">
			{#each headings as heading (heading.id)}
				<li>
					<a
						href={`#${heading.id}`}
						class={cn(
							'-ml-px block border-l py-1 transition-colors',
							heading.level === 3 ? 'pl-6 text-xs' : 'pl-3',
							activeId === heading.id
								? 'border-primary text-primary'
								: 'border-transparent text-muted-foreground hover:text-foreground'
						)}
					>
						{heading.text}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
{/if}
