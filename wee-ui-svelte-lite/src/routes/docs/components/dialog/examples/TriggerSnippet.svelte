<script lang="ts">
	import Dialog from '#lib/components/ui/Dialog.svelte';
</script>

<p class="text-sm text-muted-foreground">
	By signing up you agree to the
	<Dialog title="Terms of use" description="Last updated December 2026.">
		{#snippet trigger()}
			<span class="cursor-pointer text-primary underline-offset-4 hover:underline">terms</span>
		{/snippet}
		<p class="text-sm text-muted-foreground">Be kind, and don't resell the kit as your own.</p>
	</Dialog>.
</p>
