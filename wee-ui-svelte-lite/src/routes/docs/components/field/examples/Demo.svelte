<script lang="ts">
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let email = $state('');
</script>

<Field
	class="w-full max-w-xs"
	label="Work email"
	required
	hint="We'll send workspace invites and receipts here."
>
	{#snippet children(field)}
		<Input
			id={field.id}
			type="email"
			placeholder="you@company.com"
			aria-describedby={field.describedBy}
			aria-invalid={field.invalid || undefined}
			disabled={field.disabled}
			bind:value={email}
		/>
	{/snippet}
</Field>
