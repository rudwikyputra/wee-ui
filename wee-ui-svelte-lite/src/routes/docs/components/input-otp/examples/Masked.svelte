<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let pin = $state('1234');
</script>

<InputOTP
	label="Security PIN"
	maxlength={4}
	mask
	hint="Entered digits are masked for privacy."
	bind:value={pin}
/>
