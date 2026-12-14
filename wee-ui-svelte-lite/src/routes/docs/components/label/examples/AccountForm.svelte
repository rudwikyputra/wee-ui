<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Label from '#lib/components/ui/Label.svelte';

	let name = $state('Ada Lovelace');
	let email = $state('ada@analytical.io');
	let role = $state('');
	let nameError = $state<string | undefined>();
	let emailError = $state<string | undefined>();
	let saved = $state(false);

	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		nameError = name.trim() ? undefined : 'Display name is required.';
		emailError = email.includes('@') ? undefined : 'Enter a valid email address.';
		saved = !nameError && !emailError;
	}
</script>

<form {onsubmit} class="w-full max-w-sm space-y-4" novalidate>
	<div class="space-y-1.5">
		<Label for="account-name" required>Display name</Label>
		<Input
			id="account-name"
			bind:value={name}
			error={nameError}
			oninput={() => {
				nameError = undefined;
				saved = false;
			}}
			required
		/>
	</div>

	<div class="space-y-1.5">
		<Label for="account-email" required>Email</Label>
		<Input
			id="account-email"
			type="email"
			bind:value={email}
			error={emailError}
			oninput={() => {
				emailError = undefined;
				saved = false;
			}}
			required
		/>
	</div>

	<div class="space-y-1.5">
		<Label for="account-role" optional>Role</Label>
		<Input
			id="account-role"
			placeholder="Product Engineer"
			bind:value={role}
			oninput={() => (saved = false)}
		/>
	</div>

	<div class="space-y-1.5">
		<Label for="account-workspace" disabled>Workspace ID</Label>
		<Input id="account-workspace" value="ws_8f2k1" disabled />
	</div>

	<div class="flex items-center justify-end gap-2 pt-1">
		{#if saved}
			<span class="mr-auto text-xs font-medium text-pop-mint">Changes saved</span>
		{/if}
		<Button type="submit" size="sm">Save profile</Button>
	</div>
</form>
