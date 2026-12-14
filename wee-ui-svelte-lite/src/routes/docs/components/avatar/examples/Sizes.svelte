<script lang="ts">
	import Avatar, { type AvatarSize } from '#lib/components/ui/Avatar.svelte';

	const sizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

	const rinaAvatar = `data:image/svg+xml,${encodeURIComponent(
		'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#ede9fe"/><path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="#6d28d9"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M20 26c0-8 5-14 12-14s12 6 12 14c-3-4-8-5-12-5s-9 1-12 5Z" fill="#18181b"/></svg>'
	)}`;
</script>

<div class="flex flex-wrap items-end gap-4">
	{#each sizes as size (size)}
		<div class="flex flex-col items-center gap-1.5">
			<Avatar src={rinaAvatar} alt="Rina Halim" {size} status="online" />
			<span class="font-mono text-xs text-muted-foreground">{size}</span>
		</div>
	{/each}
</div>
