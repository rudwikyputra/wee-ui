<script lang="ts">
	import Banner from '#lib/components/ui/Banner.svelte';
	import Button from '#lib/components/ui/Button.svelte';
</script>

<Banner variant="promo" dismissible class="max-w-2xl">
	<span>
		<strong class="font-semibold">Wee UI v2.4</strong> is live — new dashboard primitives and Svelte 5
		runes support.
	</span>
	{#snippet action()}
		<Button variant="secondary" size="sm">Release notes</Button>
	{/snippet}
</Banner>
