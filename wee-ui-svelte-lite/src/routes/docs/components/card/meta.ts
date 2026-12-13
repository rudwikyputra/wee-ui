import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Card',
	slug: 'card',
	description: 'A layered surface with a hairline border, for grouping related content.',
	category: 'display',
	tier: 'lite',
	registryItem: 'card',
	source: 'src/lib/components/ui/Card.svelte',
	importName: 'Card',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'padding',
			type: "'none' | 'sm' | 'md' | 'lg'",
			default: "'md'",
			description: "Inner spacing. Use 'none' when the content brings its own, like a table."
		},
		{
			name: 'hoverable',
			type: 'boolean',
			default: 'false',
			description: 'Tints the border and surface on hover, for cards that link somewhere.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute, such as id or role.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'Card content.' }],
	a11y: {
		aria: [
			'Renders a plain <div> with no role. Add a heading inside so screen reader users can find the card.',
			'When the whole card is a link, wrap it in an <a> rather than adding an onclick to the div.'
		]
	},
	tokens: ['surface', 'surface-subtle', 'border', 'foreground', 'primary'],
	related: ['badge', 'table']
};
