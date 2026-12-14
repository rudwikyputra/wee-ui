<script lang="ts">
	import Pagination from '#lib/components/ui/Pagination.svelte';

	let page = $state(2);
</script>

<Pagination count={120} bind:page compact />
