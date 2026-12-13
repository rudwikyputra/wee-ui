<script lang="ts">
	import { LoaderCircle } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';

	let saving = $state(false);

	function save() {
		saving = true;
		setTimeout(() => (saving = false), 1500);
	}
</script>

<Button onclick={save} disabled={saving} aria-busy={saving}>
	{#if saving}
		<LoaderCircle class="h-4 w-4 animate-spin" />
		Saving...
	{:else}
		Save
	{/if}
</Button>
