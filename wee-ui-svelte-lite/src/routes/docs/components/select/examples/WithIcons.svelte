<script lang="ts">
	import { Eye, Shield, User } from 'lucide-svelte';
	import Select, { type SelectItem } from '#lib/components/ui/Select.svelte';

	const items: SelectItem[] = [
		{
			value: 'admin',
			label: 'Admin',
			description: 'Full workspace and billing access.',
			icon: Shield
		},
		{
			value: 'member',
			label: 'Member',
			description: 'Can create and edit projects.',
			icon: User
		},
		{
			value: 'viewer',
			label: 'Viewer',
			description: 'Read-only access across boards.',
			icon: Eye
		}
	];

	let role = $state('member');
</script>

<Select class="w-full max-w-xs" label="Access level" {items} bind:value={role} />
