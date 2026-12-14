<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Slider from '#lib/components/ui/Slider.svelte';

	const catalog = [
		{ name: 'Desk Lamp', price: 65, rating: 4.5 },
		{ name: 'Mechanical Keyboard', price: 145, rating: 4.8 },
		{ name: 'USB-C Dock', price: 210, rating: 4.2 },
		{ name: 'Studio Monitor Arm', price: 120, rating: 4.6 },
		{ name: 'Ergonomic Chair', price: 420, rating: 4.9 },
		{ name: 'Webcam 4K', price: 175, rating: 4.0 }
	];

	let priceRange = $state([80, 250]);
	let minRating = $state(4);
	let appliedMessage = $state('');

	const matches = $derived(
		catalog.filter(
			(item) =>
				item.price >= priceRange[0] && item.price <= priceRange[1] && item.rating >= minRating
		)
	);

	function resetFilters() {
		priceRange = [80, 250];
		minRating = 4;
		appliedMessage = '';
	}

	function applyFilters() {
		appliedMessage = `Showing ${matches.length} items from $${priceRange[0]} to $${priceRange[1]} (${minRating.toFixed(1)}+ stars).`;
	}
</script>

<Card class="w-full max-w-md space-y-5">
	<div class="flex items-start justify-between gap-3">
		<div>
			<h3 class="text-sm font-semibold text-foreground">Price filter</h3>
			<p class="mt-0.5 text-xs text-muted-foreground">
				Narrow down hardware listings by price band and rating.
			</p>
		</div>
		<Badge
			variant={matches.length > 0 ? 'violet' : 'amber'}
			class="shrink-0 font-mono tabular-nums"
		>
			{matches.length}
			{matches.length === 1 ? 'item' : 'items'}
		</Badge>
	</div>

	<div class="space-y-4 border-y border-border py-4">
		<Slider
			type="multiple"
			label="Price range"
			min={0}
			max={500}
			step={10}
			bind:value={priceRange}
			showValue
			formatValue={(v) => `$${v}`}
			onValueChange={() => (appliedMessage = '')}
		/>

		<Slider
			label="Minimum rating"
			min={1}
			max={5}
			step={0.5}
			showTicks
			showValue
			formatValue={(v) => `${v.toFixed(1)} ★`}
			bind:value={minRating}
			onValueChange={() => (appliedMessage = '')}
		/>
	</div>

	{#if appliedMessage}
		<p class="text-xs text-pop-mint" aria-live="polite">{appliedMessage}</p>
	{/if}

	<div class="flex items-center justify-end gap-2">
		<Button variant="ghost" size="sm" onclick={resetFilters}>Reset</Button>
		<Button size="sm" onclick={applyFilters}>Apply filters</Button>
	</div>
</Card>
