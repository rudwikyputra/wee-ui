<script lang="ts">
	import Input from '#lib/components/ui/Input.svelte';

	let name = $state('');
</script>

<div class="w-full max-w-xs space-y-3">
	<Input label="Your name" placeholder="Type something" bind:value={name} />
	<p class="text-sm text-muted-foreground">
		Hello, <span class="font-medium text-foreground">{name || 'stranger'}</span>.
	</p>
</div>
