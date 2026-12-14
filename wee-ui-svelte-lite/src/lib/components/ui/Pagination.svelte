<script lang="ts">
	import { Pagination } from 'bits-ui';
	import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		/** Total number of items across all pages. */
		count: number;
		/** Number of items shown per page. */
		perPage?: number;
		/** Active page number (1-indexed). Bindable. */
		page?: number;
		/** Number of page buttons shown before and after the current page. */
		siblingCount?: number;
		/** Show previous/next controls with a compact page indicator instead of page numbers. */
		compact?: boolean;
		/** Display the item range summary (e.g. "Showing 1–10 of 95"). */
		showSummary?: boolean;
		/** Called when the active page changes. */
		onPageChange?: (page: number) => void;
		class?: string;
	};

	let {
		count,
		perPage = 10,
		page = $bindable(1),
		siblingCount = 1,
		compact = false,
		showSummary = false,
		onPageChange,
		class: className = ''
	}: Props = $props();

	const safePerPage = $derived(Math.max(1, perPage));
	const totalPages = $derived(count === 0 ? 1 : Math.ceil(count / safePerPage));

	const buttonBaseClass =
		'inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2.5 text-xs font-mono tabular-nums transition-all duration-150 select-none cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100';
	const idleButtonClass = 'border-border bg-surface text-foreground hover:bg-surface-subtle';
	const activeButtonClass =
		'border-primary bg-primary text-primary-foreground hover:brightness-110';
</script>

<Pagination.Root {count} perPage={safePerPage} bind:page {siblingCount} {onPageChange}>
	{#snippet child({ props, pages, range, currentPage })}
		<nav
			aria-label="Pagination"
			{...props}
			class={cn(
				showSummary
					? 'flex w-full flex-wrap items-center justify-between gap-3'
					: 'inline-flex flex-wrap items-center gap-1',
				className
			)}
		>
			{#if showSummary}
				<p class="font-mono text-xs text-muted-foreground tabular-nums">
					Showing {range.start}–{range.end} of {count}
				</p>
			{/if}

			<div class="inline-flex flex-wrap items-center gap-1">
				<Pagination.PrevButton
					aria-label="Previous page"
					class={cn(buttonBaseClass, idleButtonClass)}
				>
					<ChevronLeft class="h-4 w-4" aria-hidden="true" />
				</Pagination.PrevButton>

				{#if compact}
					<span class="px-2 font-mono text-xs text-muted-foreground tabular-nums">
						Page {currentPage} of {totalPages}
					</span>
				{:else}
					{#each pages as pageItem (pageItem.key)}
						{#if pageItem.type === 'ellipsis'}
							<span
								aria-hidden="true"
								class="inline-flex h-8 min-w-8 items-center justify-center px-1 text-muted-foreground select-none"
							>
								<MoreHorizontal class="h-4 w-4" />
							</span>
						{:else}
							<Pagination.Page
								page={pageItem}
								aria-current={pageItem.value === currentPage ? 'page' : undefined}
								class={cn(
									buttonBaseClass,
									pageItem.value === currentPage ? activeButtonClass : idleButtonClass
								)}
							>
								{pageItem.value}
							</Pagination.Page>
						{/if}
					{/each}
				{/if}

				<Pagination.NextButton aria-label="Next page" class={cn(buttonBaseClass, idleButtonClass)}>
					<ChevronRight class="h-4 w-4" aria-hidden="true" />
				</Pagination.NextButton>
			</div>
		</nav>
	{/snippet}
</Pagination.Root>
