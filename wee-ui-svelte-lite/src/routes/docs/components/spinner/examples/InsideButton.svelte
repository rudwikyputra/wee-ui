<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Spinner from '#lib/components/ui/Spinner.svelte';

	let saving = $state(false);
	let syncing = $state(false);

	$effect(() => {
		if (!saving) return;
		const timer = setTimeout(() => {
			saving = false;
		}, 1500);
		return () => clearTimeout(timer);
	});

	function save() {
		if (saving) return;
		saving = true;
	}
</script>

<div class="flex flex-wrap items-center gap-3">
	<Button onclick={save} disabled={saving} aria-busy={saving}>
		{#if saving}
			<Spinner size="sm" aria-hidden="true" />
			Saving...
		{:else}
			Save changes
		{/if}
	</Button>

	<Button
		variant="outline"
		onclick={() => (syncing = !syncing)}
		aria-pressed={syncing}
		aria-busy={syncing}
	>
		{#if syncing}
			<Spinner size="sm" aria-hidden="true" />
			Syncing...
		{:else}
			Toggle sync
		{/if}
	</Button>
</div>
