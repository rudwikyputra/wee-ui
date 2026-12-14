<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Textarea from '#lib/components/ui/Textarea.svelte';

	let email = $state('');
	let message = $state('');
	let emailError = $state<string | undefined>();
	let messageError = $state<string | undefined>();
	let sent = $state(false);

	function submit(event: SubmitEvent) {
		event.preventDefault();
		emailError = email.trim().includes('@') ? undefined : 'Enter a valid email address.';
		messageError = message.trim().length >= 10 ? undefined : 'Please write at least 10 characters.';
		sent = !emailError && !messageError;
	}
</script>

<form class="w-full max-w-md space-y-4" onsubmit={submit} novalidate>
	<Input
		label="Email"
		type="email"
		placeholder="you@example.com"
		bind:value={email}
		error={emailError}
	/>
	<Textarea
		label="Feedback"
		placeholder="What worked well, and what felt rough?"
		autoResize
		maxlength={300}
		showCount
		bind:value={message}
		error={messageError}
		hint={sent ? 'Thanks — your feedback has been sent.' : 'Share bugs, ideas, or rough edges.'}
	/>
	<div class="flex justify-end">
		<Button type="submit">Send feedback</Button>
	</div>
</form>
