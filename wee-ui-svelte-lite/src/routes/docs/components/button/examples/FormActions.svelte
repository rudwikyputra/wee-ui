<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let name = $state('Acme Inc.');
	let saved = $state(false);

	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		saved = true;
	}
</script>

<form {onsubmit} class="w-80 space-y-4">
	<Input label="Workspace name" bind:value={name} oninput={() => (saved = false)} />
	<div class="flex justify-end gap-2">
		<Button variant="ghost" onclick={() => (name = 'Acme Inc.')}>Reset</Button>
		<Button type="submit">{saved ? 'Saved' : 'Save'}</Button>
	</div>
</form>
