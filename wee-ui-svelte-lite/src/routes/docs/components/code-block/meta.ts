import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'CodeBlock',
	slug: 'code-block',
	description:
		'A code panel with a file name header, a copy button and token colors for light and dark.',
	category: 'display',
	tier: 'lite',
	registryItem: 'code-block',
	source: 'src/lib/components/ui/CodeBlock.svelte',
	importName: 'CodeBlock',
	dependencies: ['lucide-svelte', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'code',
			type: 'string',
			required: true,
			description:
				'Raw source. Shown when there is no html, and always what Copy puts on the clipboard.'
		},
		{
			name: 'html',
			type: 'string',
			description:
				'Highlighted HTML for code. It is rendered as is, so only pass HTML you generated yourself.'
		},
		{ name: 'lang', type: 'string', description: 'Language label, shown when there is no title.' },
		{ name: 'title', type: 'string', description: 'File name or caption in the header.' },
		{ name: 'hideCopy', type: 'boolean', default: 'false', description: 'Hides the copy button.' },
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' }
	],
	snippets: [
		{ name: 'children', type: 'Snippet', description: 'Highlighted markup, used instead of html.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Focuses the copy button.' },
			{ keys: ['Enter'], description: 'Copies the code.' }
		],
		aria: [
			'The copy button is labelled "Copy code", then "Copied" for a moment after a copy.',
			'The code is in a <pre>, so screen readers keep its line breaks.'
		],
		focus: 'The copy button shows a focus ring for keyboard focus.'
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'muted-foreground', 'pop-mint'],
	related: ['kbd']
};
