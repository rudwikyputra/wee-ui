<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let code = $state('');
</script>

<InputOTP
	label="Verification code"
	hint="Enter the 6-digit code sent to your email."
	bind:value={code}
/>
