<script lang="ts">
	import Avatar from '#lib/components/ui/Avatar.svelte';

	const portrait = (bg: string, shirt: string, skin: string, hair: string) =>
		`data:image/svg+xml,${encodeURIComponent(
			`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><path d="M12 64c0-11 9-18 20-18s20 7 20 18" fill="${shirt}"/><circle cx="32" cy="27" r="11" fill="${skin}"/><path d="M20 26c0-8 5-14 12-14s12 6 12 14c-3-4-8-5-12-5s-9 1-12 5Z" fill="${hair}"/></svg>`
		)}`;

	const avatars = [
		{ alt: 'Rina Halim', src: portrait('#ede9fe', '#6d28d9', '#fde68a', '#18181b') },
		{ alt: 'Bayu Pratama', src: portrait('#d1fae5', '#10b981', '#fed7aa', '#27272a') },
		{ alt: 'Sari Dewi', src: portrait('#e0f2fe', '#0ea5e9', '#fecdd3', '#3f3f46') },
		{ alt: 'Andi Wijaya', src: portrait('#fef3c7', '#f59e0b', '#fde68a', '#18181b') }
	];
</script>

<div class="flex flex-wrap items-center gap-3">
	{#each avatars as person (person.alt)}
		<Avatar src={person.src} alt={person.alt} />
	{/each}
</div>
