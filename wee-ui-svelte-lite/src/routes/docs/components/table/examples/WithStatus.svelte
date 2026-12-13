<script lang="ts">
	import { MoreHorizontal } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Table from '#lib/components/ui/Table.svelte';
	import type { BadgeVariant } from '#lib/components/ui/Badge.svelte';

	const members: {
		name: string;
		email: string;
		role: string;
		status: string;
		variant: BadgeVariant;
	}[] = [
		{
			name: 'Rina Halim',
			email: 'rina@example.com',
			role: 'Owner',
			status: 'Active',
			variant: 'mint'
		},
		{
			name: 'Bayu Pratama',
			email: 'bayu@example.com',
			role: 'Editor',
			status: 'Invited',
			variant: 'amber'
		},
		{
			name: 'Sari Dewi',
			email: 'sari@example.com',
			role: 'Viewer',
			status: 'Suspended',
			variant: 'coral'
		}
	];
</script>

<Table class="w-full" caption="Team members">
	{#snippet header()}
		<tr>
			<th scope="col" class="px-4 py-3">Member</th>
			<th scope="col" class="px-4 py-3">Role</th>
			<th scope="col" class="px-4 py-3">Status</th>
			<th scope="col" class="px-4 py-3"><span class="sr-only">Actions</span></th>
		</tr>
	{/snippet}
	{#each members as member (member.email)}
		<tr class="transition-colors hover:bg-surface-subtle/50">
			<td class="px-4 py-3">
				<p class="font-medium">{member.name}</p>
				<p class="text-xs text-muted-foreground">{member.email}</p>
			</td>
			<td class="px-4 py-3 text-muted-foreground">{member.role}</td>
			<td class="px-4 py-3"><Badge variant={member.variant} dot>{member.status}</Badge></td>
			<td class="px-4 py-3 text-right">
				<Button variant="ghost" size="icon" aria-label={`Actions for ${member.name}`}>
					<MoreHorizontal class="h-4 w-4" />
				</Button>
			</td>
		</tr>
	{/each}
</Table>
