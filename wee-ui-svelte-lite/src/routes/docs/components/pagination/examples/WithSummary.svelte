<script lang="ts">
	import Pagination from '#lib/components/ui/Pagination.svelte';

	let page = $state(1);
</script>

<Pagination count={95} perPage={10} bind:page showSummary class="max-w-xl" />
