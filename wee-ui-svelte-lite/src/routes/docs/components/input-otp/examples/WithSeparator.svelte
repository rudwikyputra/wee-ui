<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let code = $state('');
</script>

<InputOTP
	label="One-time password"
	groups={[3, 3]}
	hint="Grouped 3-3 for easier scanning."
	bind:value={code}
/>
