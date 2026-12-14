<script lang="ts">
	import Banner from '#lib/components/ui/Banner.svelte';
	import Button from '#lib/components/ui/Button.svelte';
</script>

<Banner variant="warning" class="max-w-2xl">
	Trial expires in <span class="font-mono tabular-nums">3</span> days. Add a billing method to avoid
	downtime.
	{#snippet action()}
		<Button variant="primary" size="sm">Upgrade plan</Button>
	{/snippet}
</Banner>
