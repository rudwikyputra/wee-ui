<script lang="ts">
	import {
		ChevronDown,
		CirclePlus,
		Link,
		Mail,
		MessageSquare,
		Settings,
		UserPlus
	} from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import DropdownMenu, { type DropdownMenuEntry } from '#lib/components/ui/DropdownMenu.svelte';

	const items: DropdownMenuEntry[] = [
		{
			type: 'group',
			heading: 'Workspace',
			items: [
				{ label: 'New project', icon: CirclePlus, shortcut: ['⌘', 'N'] },
				{
					type: 'sub',
					label: 'Invite members',
					icon: UserPlus,
					items: [
						{ label: 'Send email', icon: Mail },
						{ label: 'Slack message', icon: MessageSquare },
						{ type: 'separator' },
						{ label: 'Copy invite link', icon: Link }
					]
				},
				{ label: 'Team settings', icon: Settings }
			]
		}
	];
</script>

<DropdownMenu {items}>
	{#snippet trigger({ props })}
		<Button variant="outline" {...props}>
			Workspace
			<ChevronDown class="h-4 w-4 text-muted-foreground" />
		</Button>
	{/snippet}
</DropdownMenu>
