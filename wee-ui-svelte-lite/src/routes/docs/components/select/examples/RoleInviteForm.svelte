<script lang="ts">
	import { Eye, Shield, User } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const roles: SelectItem[] = [
		{
			value: 'admin',
			label: 'Admin',
			description: 'Manage members and billing settings.',
			icon: Shield
		},
		{
			value: 'member',
			label: 'Member',
			description: 'Create, edit and publish projects.',
			icon: User
		},
		{
			value: 'viewer',
			label: 'Viewer',
			description: 'Read-only access to dashboards.',
			icon: Eye
		}
	];

	let email = $state('');
	let role = $state('member');
	let emailError = $state<string | undefined>();
	let roleError = $state<string | undefined>();
	let invitedMessage = $state<string | undefined>();

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		emailError = email.includes('@') ? undefined : 'Enter a valid email address.';
		roleError = role ? undefined : 'Select a role for this member.';

		if (emailError || roleError) {
			invitedMessage = undefined;
			return;
		}

		const roleLabel = roles.find((item) => item.value === role)?.label ?? role;
		invitedMessage = `Invite sent to ${email} as ${roleLabel}.`;
		email = '';
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-4" onsubmit={handleSubmit} novalidate>
		<div>
			<h3 class="text-sm font-semibold text-foreground">Invite team member</h3>
			<p class="mt-0.5 text-xs text-muted-foreground">
				Send an email invitation and assign a workspace role.
			</p>
		</div>

		<Input
			label="Work email"
			type="email"
			name="email"
			placeholder="alex@company.com"
			bind:value={email}
			error={emailError}
			oninput={() => {
				emailError = undefined;
				invitedMessage = undefined;
			}}
		/>

		<Select
			label="Role"
			name="role"
			items={roles}
			bind:value={role}
			error={roleError}
			onValueChange={() => {
				roleError = undefined;
				invitedMessage = undefined;
			}}
		/>

		{#if invitedMessage}
			<p class="text-xs font-medium text-pop-mint">{invitedMessage}</p>
		{/if}

		<div class="flex items-center justify-end gap-2 pt-1">
			<Button
				variant="ghost"
				size="sm"
				onclick={() => {
					email = '';
					role = 'member';
					emailError = undefined;
					roleError = undefined;
					invitedMessage = undefined;
				}}
			>
				Reset
			</Button>
			<Button type="submit" size="sm">Send invite</Button>
		</div>
	</form>
</Card>
