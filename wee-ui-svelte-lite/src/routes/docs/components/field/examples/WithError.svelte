<script lang="ts">
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let domain = $state('my domain');

	const error = $derived(
		/\s/.test(domain)
			? "Subdomains can't contain spaces."
			: !domain.trim()
				? 'Enter a subdomain.'
				: undefined
	);
</script>

<Field
	class="w-full max-w-xs"
	label="Subdomain"
	required
	hint={`Your team will sign in at ${domain || 'team'}.wee.app.`}
	{error}
>
	{#snippet children(field)}
		<Input
			id={field.id}
			placeholder="team"
			aria-describedby={field.describedBy}
			aria-invalid={field.invalid || undefined}
			disabled={field.disabled}
			bind:value={domain}
		/>
	{/snippet}
</Field>
