import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Kbd',
	slug: 'kbd',
	description: 'A keyboard key hint for shortcuts like ⌘ K.',
	category: 'display',
	tier: 'lite',
	registryItem: 'kbd',
	source: 'src/lib/components/ui/Kbd.svelte',
	importName: 'Kbd',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{ name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Key size.' },
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLElement>',
			description: 'Any other attribute, such as title.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'The key, for example ⌘ or K.' }],
	a11y: {
		aria: [
			'Renders a native <kbd>, which screen readers can announce as keyboard input.',
			'Symbols like ⌘ may be read oddly. Add a title such as "Command" when it matters.'
		]
	},
	tokens: ['surface', 'border', 'muted-foreground'],
	related: ['code-block', 'input']
};
