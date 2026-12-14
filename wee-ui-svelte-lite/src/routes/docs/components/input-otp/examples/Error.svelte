<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let code = $state('123456');
</script>

<InputOTP
	label="Verification code"
	groups={[3, 3]}
	bind:value={code}
	error="That code has expired. Request a new one."
/>
