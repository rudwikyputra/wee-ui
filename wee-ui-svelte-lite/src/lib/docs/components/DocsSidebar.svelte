<script lang="ts">
	import { page } from '$app/state';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { cn } from '#lib/utils/cn.ts';
	import { docsSections } from '../nav.ts';
	import { withBase, withoutBase } from '../paths.ts';

	let { onNavigate }: { onNavigate?: () => void } = $props();

	const current = $derived(withoutBase(page.url.pathname).replace(/\/$/, '') || '/');
</script>

<nav aria-label="Docs" class="space-y-7 text-sm">
	{#each docsSections as section (section.label)}
		<div class="space-y-2">
			<p class="px-2 text-xs font-semibold tracking-tight text-foreground">{section.label}</p>
			{#each section.groups as group (group.label)}
				<div class="space-y-1">
					{#if group.label}
						<p
							class="px-2 pt-2 text-[11px] font-medium tracking-wide text-muted-foreground/80 uppercase"
						>
							{group.label}
						</p>
					{/if}
					<ul class="space-y-0.5">
						{#each group.items as item (item.title)}
							<li>
								{#if item.disabled}
									<span
										class="flex h-8 items-center justify-between rounded-lg px-2 text-muted-foreground/60"
									>
										{item.title}
										{#if item.badge}<Badge variant="outline">{item.badge}</Badge>{/if}
									</span>
								{:else}
									<a
										href={withBase(item.href)}
										onclick={() => onNavigate?.()}
										aria-current={current === item.href ? 'page' : undefined}
										class={cn(
											'flex h-8 items-center justify-between rounded-lg px-2 transition-all duration-150 active:scale-[0.98]',
											current === item.href
												? 'bg-primary/10 font-medium text-primary'
												: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
										)}
									>
										{item.title}
										{#if item.badge}<Badge variant="amber">{item.badge}</Badge>{/if}
									</a>
								{/if}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	{/each}
</nav>
