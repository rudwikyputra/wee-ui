<script lang="ts">
	import Banner from '#lib/components/ui/Banner.svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let open = $state(true);
</script>

<div class="w-full max-w-2xl">
	{#if open}
		<Banner variant="info" dismissible bind:open>
			We updated our privacy policy. Changes take effect on <span class="font-mono tabular-nums">
				2026-05-01
			</span>.
		</Banner>
	{:else}
		<Button variant="secondary" size="sm" onclick={() => (open = true)}>Show banner again</Button>
	{/if}
</div>
