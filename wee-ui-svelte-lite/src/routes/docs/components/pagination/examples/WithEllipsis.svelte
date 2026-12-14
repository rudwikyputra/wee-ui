<script lang="ts">
	import Pagination from '#lib/components/ui/Pagination.svelte';

	let page = $state(6);
</script>

<Pagination count={180} bind:page />
