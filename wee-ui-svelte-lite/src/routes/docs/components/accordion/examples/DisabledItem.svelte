<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';

	const items: AccordionItem[] = [
		{ value: 'free', title: 'Free plan', content: 'Up to 3 projects and 1 seat.' },
		{ value: 'team', title: 'Team plan', content: 'Unlimited projects and 10 seats.' },
		{
			value: 'enterprise',
			title: 'Enterprise plan (coming soon)',
			content: 'Talk to sales.',
			disabled: true
		}
	];
</script>

<Accordion {items} class="max-w-md" />
