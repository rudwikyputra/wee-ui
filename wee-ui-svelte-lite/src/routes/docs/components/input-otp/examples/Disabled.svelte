<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';
</script>

<InputOTP
	label="Locked code"
	value="4829"
	maxlength={4}
	disabled
	hint="Too many attempts. Try again in 5 minutes."
/>
