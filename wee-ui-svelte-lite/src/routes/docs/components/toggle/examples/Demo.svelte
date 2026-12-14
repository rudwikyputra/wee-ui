<script lang="ts">
	import { Bookmark } from 'lucide-svelte';
	import Toggle from '#lib/components/ui/Toggle.svelte';

	let bookmarked = $state(false);
</script>

<Toggle variant="outline" bind:pressed={bookmarked}>
	<Bookmark class="h-4 w-4" />
	{bookmarked ? 'Bookmarked' : 'Bookmark'}
</Toggle>
