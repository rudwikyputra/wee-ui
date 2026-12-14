<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let code = $state('482910');
</script>

<InputOTP
	label="Authenticator code"
	maxlength={6}
	hint="Defaults to 6 numeric digits."
	bind:value={code}
/>
