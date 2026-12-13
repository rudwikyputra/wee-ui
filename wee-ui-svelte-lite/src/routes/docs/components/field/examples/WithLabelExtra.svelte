<script lang="ts">
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let password = $state('');
	let resetSent = $state(false);
</script>

<div class="w-full max-w-xs space-y-4">
	<Field
		label="Password"
		required
		hint={resetSent ? 'Reset instructions sent to your inbox.' : 'Minimum 8 characters.'}
	>
		{#snippet labelExtra()}
			<button
				type="button"
				onclick={() => (resetSent = true)}
				class="cursor-pointer text-xs font-medium text-primary hover:underline"
			>
				Forgot password?
			</button>
		{/snippet}
		{#snippet children(field)}
			<Input
				id={field.id}
				type="password"
				placeholder="••••••••"
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
				bind:value={password}
			/>
		{/snippet}
	</Field>

	<Field label="Workspace ID" disabled hint="Assigned automatically on creation.">
		{#snippet children(field)}
			<Input
				id={field.id}
				value="ws_9k4m2"
				aria-describedby={field.describedBy}
				aria-invalid={field.invalid || undefined}
				disabled={field.disabled}
			/>
		{/snippet}
	</Field>
</div>
