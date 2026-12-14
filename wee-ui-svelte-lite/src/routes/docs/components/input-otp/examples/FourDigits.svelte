<script lang="ts">
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	let pin = $state('');
</script>

<div class="space-y-2">
	<InputOTP label="4-digit PIN" maxlength={4} bind:value={pin} />
	<p class="font-mono text-xs text-muted-foreground tabular-nums">
		Value: {pin || '—'}
	</p>
</div>
