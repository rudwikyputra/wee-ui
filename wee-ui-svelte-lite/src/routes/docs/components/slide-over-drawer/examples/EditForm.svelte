<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import SlideOverDrawer from '#lib/components/ui/SlideOverDrawer.svelte';

	let open = $state(false);
	let name = $state('Rina Halim');
	let email = $state('rina@example.com');
</script>

<Button onclick={() => (open = true)}>Edit customer</Button>

<SlideOverDrawer bind:open title="Edit customer" description="Changes save when you press Save.">
	<form
		id="edit-customer"
		class="space-y-4"
		onsubmit={(event) => {
			event.preventDefault();
			open = false;
		}}
	>
		<Input label="Name" bind:value={name} />
		<Input label="Email" type="email" bind:value={email} />
	</form>

	{#snippet footer()}
		<div class="flex justify-end gap-2">
			<Button variant="ghost" size="sm" onclick={() => (open = false)}>Cancel</Button>
			<Button size="sm" type="submit" form="edit-customer">Save</Button>
		</div>
	{/snippet}
</SlideOverDrawer>
