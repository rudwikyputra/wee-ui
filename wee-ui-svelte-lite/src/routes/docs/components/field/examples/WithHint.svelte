<script lang="ts">
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let slug = $state('acme-studio');
</script>

<Field
	class="w-full max-w-xs"
	label="Workspace URL"
	optional
	hint="Lowercase letters, numbers, and hyphens only."
>
	{#snippet children(field)}
		<Input
			id={field.id}
			placeholder="my-workspace"
			aria-describedby={field.describedBy}
			aria-invalid={field.invalid || undefined}
			disabled={field.disabled}
			bind:value={slug}
		/>
	{/snippet}
</Field>
