import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Badge',
	slug: 'badge',
	description: 'A small pill for status, counts and labels, in the Playful Minimalism accents.',
	category: 'display',
	tier: 'lite',
	registryItem: 'badge',
	source: 'src/lib/components/ui/Badge.svelte',
	importName: 'Badge',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'default' | 'violet' | 'mint' | 'amber' | 'coral' | 'sky' | 'outline'",
			default: "'default'",
			description: 'Color. Mint for success, amber for warning, coral for errors, sky for info.'
		},
		{
			name: 'dot',
			type: 'boolean',
			default: 'false',
			description: 'Shows a small dot before the label, in the same color.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLSpanElement>',
			description: 'Any other attribute, such as title or aria-label.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'Label.' }],
	a11y: {
		aria: [
			'Renders a <span>, so it reads as plain text in its sentence.',
			'The dot is aria-hidden. Do not rely on color alone: the label should say the status.'
		]
	},
	tokens: ['surface-subtle', 'border', 'primary', 'pop-mint', 'pop-amber', 'pop-coral', 'pop-sky'],
	related: ['card', 'table']
};
