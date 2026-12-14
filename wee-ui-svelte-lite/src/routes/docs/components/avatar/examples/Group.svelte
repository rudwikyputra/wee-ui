<script lang="ts">
	import AvatarGroup, { type AvatarItem } from '#lib/components/ui/AvatarGroup.svelte';

	const portrait = (bg: string, shirt: string) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="${shirt}"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M20 26c0-8 5-14 12-14s12 6 12 14c-3-4-8-5-12-5s-9 1-12 5Z" fill="#18181b"/></svg>`
		)}`;

	const items: AvatarItem[] = [
		{ id: 'rina', src: portrait('#ede9fe', '#6d28d9'), alt: 'Rina Halim' },
		{ id: 'bayu', src: portrait('#d1fae5', '#10b981'), alt: 'Bayu Pratama' },
		{ id: 'sari', alt: 'Sari Dewi' },
		{ id: 'nadia', src: portrait('#e0f2fe', '#0ea5e9'), alt: 'Nadia Putri' },
		{ id: 'andi', alt: 'Andi Wijaya' },
		{ id: 'taufik', alt: 'Taufik Hidayat' }
	];
</script>

<div class="flex flex-col items-start gap-4">
	<AvatarGroup {items} max={4} />
	<AvatarGroup {items} max={3} size="sm" />
</div>
