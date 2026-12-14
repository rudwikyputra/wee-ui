<script lang="ts">
	import Avatar, { type AvatarStatus } from '#lib/components/ui/Avatar.svelte';
	import AvatarGroup, { type AvatarItem } from '#lib/components/ui/AvatarGroup.svelte';
	import Badge, { type BadgeVariant } from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';

	const portrait = (bg: string, shirt: string) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="${shirt}"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M20 26c0-8 5-14 12-14s12 6 12 14c-3-4-8-5-12-5s-9 1-12 5Z" fill="#18181b"/></svg>`
		)}`;

	type Collaborator = AvatarItem & {
		role: string;
		email: string;
		badgeVariant: BadgeVariant;
		status: AvatarStatus;
	};

	const collaborators: Collaborator[] = [
		{
			id: 'rina',
			src: portrait('#ede9fe', '#6d28d9'),
			alt: 'Rina Halim',
			role: 'Owner',
			email: 'rina@wee.dev',
			badgeVariant: 'violet',
			status: 'online'
		},
		{
			id: 'bayu',
			src: portrait('#d1fae5', '#10b981'),
			alt: 'Bayu Pratama',
			role: 'Maintainer',
			email: 'bayu@wee.dev',
			badgeVariant: 'mint',
			status: 'online'
		},
		{
			id: 'sari',
			alt: 'Sari Dewi',
			role: 'Reviewer',
			email: 'sari@wee.dev',
			badgeVariant: 'sky',
			status: 'away'
		},
		{
			id: 'nadia',
			src: portrait('#e0f2fe', '#0ea5e9'),
			alt: 'Nadia Putri',
			role: 'Designer',
			email: 'nadia@wee.dev',
			badgeVariant: 'default',
			status: 'busy'
		},
		{
			id: 'andi',
			alt: 'Andi Wijaya',
			role: 'Guest',
			email: 'andi@wee.dev',
			badgeVariant: 'outline',
			status: 'offline'
		},
		{
			id: 'taufik',
			alt: 'Taufik Hidayat',
			role: 'Guest',
			email: 'taufik@wee.dev',
			badgeVariant: 'outline',
			status: 'offline'
		}
	];

	let invited = $state(false);
</script>

<Card class="w-full max-w-lg" padding="none">
	<div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
		<div>
			<div class="flex items-center gap-2">
				<h3 class="text-sm font-semibold tracking-tight text-foreground">Project collaborators</h3>
				<Badge variant="mint" dot>Active</Badge>
			</div>
			<p class="mt-0.5 text-xs text-muted-foreground">
				Members with write access to wee-ui-svelte-lite.
			</p>
		</div>
		<AvatarGroup items={collaborators} max={4} size="sm" />
	</div>

	<ul class="divide-y divide-border">
		{#each collaborators.slice(0, 4) as member (member.id)}
			<li class="flex items-center justify-between gap-3 px-5 py-3">
				<div class="flex min-w-0 items-center gap-3">
					<Avatar src={member.src} alt={member.alt} status={member.status} size="sm" />
					<div class="min-w-0">
						<p class="truncate text-sm font-medium text-foreground">{member.alt}</p>
						<p class="truncate font-mono text-xs text-muted-foreground">{member.email}</p>
					</div>
				</div>
				<Badge variant={member.badgeVariant}>{member.role}</Badge>
			</li>
		{/each}
	</ul>

	<div
		class="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface-subtle/50 px-5 py-3"
	>
		<span class="font-mono text-xs text-muted-foreground tabular-nums">
			{collaborators.length} total members
		</span>
		<div class="flex items-center gap-2">
			<Button variant="outline" size="sm">Manage</Button>
			<Button size="sm" onclick={() => (invited = !invited)}>
				{invited ? 'Invite sent' : 'Invite member'}
			</Button>
		</div>
	</div>
</Card>
