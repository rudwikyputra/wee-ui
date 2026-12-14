<script lang="ts">
	import Checkbox from '#lib/components/ui/Checkbox.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';
	import Textarea from '#lib/components/ui/Textarea.svelte';

	const roles: SelectItem[] = [
		{ value: 'admin', label: 'Admin' },
		{ value: 'editor', label: 'Editor' },
		{ value: 'viewer', label: 'Viewer' }
	];

	let name = $state('Ada Lovelace');
	let role = $state('editor');
	let bio = $state('');
	let agreed = $state(true);
</script>

<div class="w-full max-w-sm space-y-4">
	<Field label="Full name" required>
		{#snippet children(field)}
			<Input
				id={field.id}
				placeholder="Ada Lovelace"
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={name}
			/>
		{/snippet}
	</Field>

	<Field label="Role" hint="Controls what you can edit in the workspace.">
		{#snippet children(field)}
			<Select
				id={field.id}
				items={roles}
				aria-describedby={field.describedBy}
				disabled={field.disabled}
				bind:value={role}
			/>
		{/snippet}
	</Field>

	<Field label="Bio" optional hint="Appears on your public profile.">
		{#snippet children(field)}
			<Textarea
				id={field.id}
				rows={2}
				placeholder="Building developer tools and design systems..."
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={bio}
			/>
		{/snippet}
	</Field>

	<Field
		label="Workspace guidelines"
		required
		error={agreed ? undefined : 'Confirm you agree before continuing.'}
	>
		{#snippet children(field)}
			<Checkbox
				id={field.id}
				label="I agree to follow the team code of conduct"
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid}
				disabled={field.disabled}
				bind:checked={agreed}
			/>
		{/snippet}
	</Field>
</div>
