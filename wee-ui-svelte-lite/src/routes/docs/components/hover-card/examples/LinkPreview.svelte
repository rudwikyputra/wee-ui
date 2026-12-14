<script lang="ts">
	import { ExternalLink } from 'lucide-svelte';
	import HoverCard from '#lib/components/ui/HoverCard.svelte';
</script>

<p class="text-sm text-muted-foreground">
	Components follow the
	<HoverCard class="w-80 p-0">
		{#snippet trigger({ props })}
			<a
				href="https://bits-ui.com"
				target="_blank"
				rel="noreferrer"
				class="font-medium text-primary underline-offset-4 hover:underline"
				{...props}
			>
				Bits UI
			</a>
		{/snippet}
		<div
			class="h-24 rounded-t-xl bg-gradient-to-br from-primary/30 via-pop-sky/20 to-pop-mint/20"
		></div>
		<div class="space-y-1 p-4">
			<p class="flex items-center gap-1.5 font-semibold">
				Bits UI <ExternalLink class="h-3.5 w-3.5 text-muted-foreground" />
			</p>
			<p class="text-muted-foreground">Headless components for Svelte.</p>
			<p class="font-mono text-xs text-muted-foreground">bits-ui.com</p>
		</div>
	</HoverCard>
	primitives.
</p>
