<script lang="ts">
	import Avatar, { type AvatarStatus } from '#lib/components/ui/Avatar.svelte';

	const statuses: { status: AvatarStatus; alt: string; label: string }[] = [
		{ status: 'online', alt: 'Rina Halim', label: 'Online' },
		{ status: 'away', alt: 'Bayu Pratama', label: 'Away' },
		{ status: 'busy', alt: 'Sari Dewi', label: 'Busy' },
		{ status: 'offline', alt: 'Andi Wijaya', label: 'Offline' }
	];
</script>

<div class="flex flex-wrap items-center gap-5">
	{#each statuses as item (item.status)}
		<div class="flex flex-col items-center gap-1.5">
			<Avatar alt={item.alt} status={item.status} />
			<span class="text-xs text-muted-foreground">{item.label}</span>
		</div>
	{/each}
</div>
