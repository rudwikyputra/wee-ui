<script lang="ts">
	import type { ComponentMeta } from '../types.ts';

	let { meta }: { meta: ComponentMeta } = $props();
</script>

<div class="not-prose">
	<p class="mb-3 text-sm text-muted-foreground">
		{meta.title} uses these theme tokens. Change them in
		<code class="font-mono text-xs">src/app.css</code> and every component follows.
	</p>
	<div class="grid gap-2 sm:grid-cols-2">
		{#each meta.tokens as token (token)}
			<div
				class="flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
			>
				<span
					class="h-6 w-6 shrink-0 rounded-md border border-border"
					style:background-color={`var(--color-${token})`}
				></span>
				<span class="font-mono text-xs text-foreground">--color-{token}</span>
			</div>
		{/each}
	</div>
</div>
