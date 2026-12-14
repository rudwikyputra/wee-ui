<script lang="ts">
	import Accordion, { type AccordionItem } from '#lib/components/ui/Accordion.svelte';

	const items: AccordionItem[] = [
		{
			value: 'install',
			title: 'How do I install Wee UI?',
			content: 'Run jsrepo init once, then add any component with jsrepo add.'
		},
		{
			value: 'theme',
			title: 'Does it support dark mode?',
			content: 'Yes. Every component reads the same tokens, so light and dark switch together.'
		},
		{
			value: 'license',
			title: 'Can I use it in client work?',
			content: 'Wee UI Lite is MIT licensed, so you can use it in any project.'
		}
	];
</script>

<Accordion {items} value="install" class="max-w-md" />
