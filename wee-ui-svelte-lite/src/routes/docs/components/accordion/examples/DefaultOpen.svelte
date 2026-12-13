<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';

	const items: AccordionItem[] = [
		{ value: 'overview', title: 'Overview', content: 'This section starts open.' },
		{ value: 'details', title: 'Details', content: 'This one starts closed.' }
	];
</script>

<Accordion {items} value="overview" class="max-w-md" />
