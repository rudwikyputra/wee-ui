<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';

	const items: AccordionItem[] = [
		{ value: 'a', title: 'Profile', content: 'Your name, photo and bio.' },
		{ value: 'b', title: 'Notifications', content: 'Email and push alerts.' },
		{ value: 'c', title: 'Security', content: 'Password and two-factor sign-in.' }
	];
</script>

<!-- Opening one section closes the others. -->
<Accordion {items} type="single" class="max-w-md" />
