<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { componentGroups } from '#lib/docs/nav.ts';
	import { withBase } from '#lib/docs/paths.ts';
</script>

<svelte:head>
	<title>Components · Wee UI</title>
</svelte:head>

<h1>Components</h1>
<p>
	Every Lite component lives in your own codebase. Pick one, copy it in with jsrepo, and change it
	however you like.
</p>

{#each componentGroups as group (group.label)}
	<h2 id={group.label.toLowerCase().replace(/[^a-z]+/g, '-')}>{group.label}</h2>
	<div class="not-prose grid gap-3 sm:grid-cols-2">
		{#each group.items as item (item.href)}
			<a
				href={withBase(item.href)}
				class="group flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-4 transition-all duration-150 hover:border-primary/40 active:scale-[0.98]"
			>
				<span class="flex items-center justify-between gap-2">
					<span class="font-semibold tracking-tight text-foreground group-hover:text-primary">
						{item.title}
					</span>
					{#if item.badge}
						<Badge variant="amber">{item.badge}</Badge>
					{:else}
						<ArrowUpRight
							class="h-4 w-4 text-muted-foreground transition-colors group-hover:text-primary"
						/>
					{/if}
				</span>
				<span class="text-sm text-muted-foreground">{item.description}</span>
			</a>
		{/each}
	</div>
{/each}
