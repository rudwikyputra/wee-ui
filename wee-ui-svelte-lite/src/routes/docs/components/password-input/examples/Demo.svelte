<script lang="ts">
	import PasswordInput from '#lib/components/ui/PasswordInput.svelte';

	let password = $state('');
</script>

<PasswordInput
	class="w-full max-w-xs"
	label="Password"
	placeholder="Enter your password"
	bind:value={password}
/>
