<script lang="ts">
	import ScrollArea from '#lib/components/ui/ScrollArea.svelte';

	const palettes = [
		{ name: 'Electric Violet', token: '--color-primary', swatch: 'bg-primary' },
		{ name: 'Mint Signal', token: '--color-pop-mint', swatch: 'bg-pop-mint' },
		{ name: 'Amber Glow', token: '--color-pop-amber', swatch: 'bg-pop-amber' },
		{ name: 'Coral Alert', token: '--color-pop-coral', swatch: 'bg-pop-coral' },
		{ name: 'Sky Pulse', token: '--color-pop-sky', swatch: 'bg-pop-sky' },
		{ name: 'Warm Surface', token: '--color-surface-subtle', swatch: 'bg-surface-subtle' }
	];
</script>

<ScrollArea
	orientation="horizontal"
	class="w-full max-w-md rounded-xl border border-border bg-surface"
>
	<div class="flex w-max gap-3 p-4">
		{#each palettes as item (item.token)}
			<div class="w-36 shrink-0 rounded-lg border border-border bg-background p-3">
				<div class={`h-14 w-full rounded-md border border-border ${item.swatch}`}></div>
				<p class="mt-2.5 text-xs font-medium text-foreground">{item.name}</p>
				<p class="mt-0.5 font-mono text-[11px] text-muted-foreground">{item.token}</p>
			</div>
		{/each}
	</div>
</ScrollArea>
