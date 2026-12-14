<script lang="ts">
	import PasswordInput from '#lib/components/ui/PasswordInput.svelte';

	let password = $state('1234');
</script>

<PasswordInput
	class="w-full max-w-xs"
	label="Password"
	error="Password must be at least 8 characters."
	bind:value={password}
/>
