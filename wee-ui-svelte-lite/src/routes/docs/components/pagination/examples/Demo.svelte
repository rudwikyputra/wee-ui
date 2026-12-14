<script lang="ts">
	import Pagination from '#lib/components/ui/Pagination.svelte';

	let page = $state(1);
</script>

<Pagination count={50} bind:page />
