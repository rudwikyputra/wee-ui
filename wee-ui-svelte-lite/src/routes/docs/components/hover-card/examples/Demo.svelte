<script lang="ts">
	import HoverCard from '#lib/components/ui/HoverCard.svelte';
</script>

<p class="text-sm text-muted-foreground">
	Design review led by
	<HoverCard>
		{#snippet trigger({ props })}
			<a
				href="https://example.com/people/nadia"
				class="font-medium text-primary underline-offset-4 hover:underline"
				{...props}
			>
				@nadia
			</a>
		{/snippet}
		<div class="flex gap-3">
			<div
				class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/12 font-semibold text-primary"
			>
				NR
			</div>
			<div class="min-w-0">
				<p class="font-semibold">Nadia Rahma</p>
				<p class="text-muted-foreground">Product designer, Wee UI</p>
				<p class="mt-2 text-xs text-muted-foreground">
					Joined <span class="font-mono tabular-nums">2024-03-18</span>
				</p>
			</div>
		</div>
	</HoverCard>
</p>
