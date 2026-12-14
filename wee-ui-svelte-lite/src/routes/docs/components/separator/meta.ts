import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Separator',
	slug: 'separator',
	description: 'A hairline that splits content, horizontal or vertical, with an optional label.',
	category: 'display',
	tier: 'lite',
	registryItem: 'separator',
	source: 'src/lib/components/ui/Separator.svelte',
	importName: 'Separator',
	bitsUi: 'https://bits-ui.com/docs/components/separator',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			default: "'horizontal'",
			description: 'Direction of the line. A vertical line takes the height of its flex row.'
		},
		{
			name: 'decorative',
			type: 'boolean',
			default: 'true',
			description:
				'True hides the line from screen readers. Set false when it splits real sections.'
		},
		{
			name: 'label',
			type: 'string',
			description: 'Text in the middle of a horizontal line, for example "or".'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' }
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Custom middle content for a horizontal line. Takes the place of label.'
		}
	],
	dataAttributes: [
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'On the line.'
		}
	],
	a11y: {
		aria: [
			'Decorative lines get role none, so screen readers skip them.',
			'With decorative set to false, the line gets role separator and aria-orientation.'
		],
		focus: 'A separator is never focusable.'
	},
	tokens: ['border', 'muted-foreground'],
	related: ['card']
};
