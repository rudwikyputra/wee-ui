<script lang="ts">
	import { Mail } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	let email = $state('');
	let error = $state<string | undefined>();
	let sent = $state(false);

	function submit(event: SubmitEvent) {
		event.preventDefault();
		error = email.includes('@') ? undefined : 'Enter a valid email address.';
		sent = !error;
	}
</script>

<form class="flex w-full max-w-md items-start gap-2" onsubmit={submit} novalidate>
	<Input
		class="flex-1"
		type="email"
		placeholder="you@example.com"
		aria-label="Email"
		bind:value={email}
		{error}
		hint={sent ? 'Thanks, you are on the list.' : undefined}
	>
		{#snippet leading()}
			<Mail class="h-4 w-4" />
		{/snippet}
	</Input>
	<Button type="submit">Subscribe</Button>
</form>
