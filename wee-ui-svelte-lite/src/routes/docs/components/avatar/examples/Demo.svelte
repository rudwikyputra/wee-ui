<script lang="ts">
	import Avatar from '#lib/components/ui/Avatar.svelte';
	import AvatarGroup, { type AvatarItem } from '#lib/components/ui/AvatarGroup.svelte';

	const portrait = (bg: string, shirt: string, hair: string) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="${shirt}"/><circle cx="32" cy="27" r="11" fill="#fde68a"/><path d="M20 26c0-8 5-14 12-14s12 6 12 14c-3-4-8-5-12-5s-9 1-12 5Z" fill="${hair}"/></svg>`
		)}`;

	const rinaAvatar = portrait('#ede9fe', '#6d28d9', '#27272a');
	const sariAvatar = portrait('#d1fae5', '#10b981', '#18181b');
	const nadiaAvatar = portrait('#e0f2fe', '#0ea5e9', '#3f3f46');

	const team: AvatarItem[] = [
		{ id: '1', src: rinaAvatar, alt: 'Rina Halim' },
		{ id: '2', alt: 'Bayu Pratama' },
		{ id: '3', src: sariAvatar, alt: 'Sari Dewi' },
		{ id: '4', src: nadiaAvatar, alt: 'Nadia Putri' },
		{ id: '5', alt: 'Andi Wijaya' }
	];
</script>

<div class="flex flex-wrap items-center gap-6">
	<div class="flex items-center gap-3">
		<Avatar src={rinaAvatar} alt="Rina Halim" status="online" />
		<Avatar alt="Bayu Pratama" status="away" />
		<Avatar />
	</div>
	<div class="h-6 w-px bg-border" aria-hidden="true"></div>
	<AvatarGroup items={team} max={3} />
</div>
