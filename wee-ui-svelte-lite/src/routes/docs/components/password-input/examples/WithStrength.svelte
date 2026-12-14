<script lang="ts">
	import PasswordInput from '#lib/components/ui/PasswordInput.svelte';

	let password = $state('WeeUI2026!');
</script>

<PasswordInput
	class="w-full max-w-xs"
	label="New password"
	showStrength
	hint="Use 8+ characters with mixed case, numbers, and symbols."
	bind:value={password}
/>
