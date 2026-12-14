<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		header?: Snippet;
		children?: Snippet;
		caption?: string;
		class?: string;
		tableClass?: string;
	};

	let { header, children, caption, class: className = '', tableClass = '' }: Props = $props();
</script>

<div class={cn('overflow-hidden rounded-xl border border-border bg-surface', className)}>
	<div class="overflow-x-auto">
		<table class={cn('w-full border-collapse text-left text-sm', tableClass)}>
			{#if caption}
				<caption class="sr-only">{caption}</caption>
			{/if}
			{#if header}
				<thead
					class="border-b border-border bg-surface-subtle/60 text-xs font-medium text-muted-foreground"
				>
					{@render header()}
				</thead>
			{/if}
			<tbody class="divide-y divide-border text-foreground">
				{@render children?.()}
			</tbody>
		</table>
	</div>
</div>
