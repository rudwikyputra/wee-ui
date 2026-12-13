<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Label from '#lib/components/ui/Label.svelte';

	let email = $state('');
	let invited = $state(false);

	function onsubmit(event: SubmitEvent) {
		event.preventDefault();
		if (!email.trim()) return;
		invited = true;
	}
</script>

<form {onsubmit} class="w-full max-w-sm space-y-1.5">
	<div class="flex items-center justify-between gap-2">
		<Label for="invite-email" required>Teammate email</Label>
		<span class="text-xs text-muted-foreground">Role: Member</span>
	</div>
	<div class="flex items-start gap-2">
		<Input
			id="invite-email"
			class="flex-1"
			type="email"
			placeholder="teammate@company.com"
			bind:value={email}
			oninput={() => (invited = false)}
			hint={invited ? `Invite sent to ${email}.` : undefined}
			required
		/>
		<Button type="submit">Invite</Button>
	</div>
</form>
