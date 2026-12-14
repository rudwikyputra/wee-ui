import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Skeleton',
	slug: 'skeleton',
	description: 'A pulsing placeholder block that reserves layout space while content is loading.',
	category: 'feedback',
	tier: 'lite',
	registryItem: 'skeleton',
	source: 'src/lib/components/ui/Skeleton.svelte',
	importName: 'Skeleton',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'text' | 'circle' | 'rect'",
			default: "'rect'",
			description:
				'Placeholder shape. Uses rounded-md for text, rounded-full for circle, and rounded-xl for rect.'
		},
		{
			name: 'lines',
			type: 'number',
			default: '1',
			description:
				'Number of stacked text lines when variant is text. When greater than 1, the last line renders at w-3/4.'
		},
		{
			name: 'width',
			type: 'string',
			description: "Optional CSS width value such as '40px' or '100%'."
		},
		{
			name: 'height',
			type: 'string',
			description:
				'Optional CSS height value. Applied to each line when rendering multiple text lines.'
		},
		{
			name: 'animate',
			type: 'boolean',
			default: 'true',
			description:
				'Enables the pulse animation, automatically disabled when prefers-reduced-motion is active.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLAttributes<HTMLDivElement>',
			description: 'Any other attribute on the root element, such as id or data-* attributes.'
		}
	],
	a11y: {
		aria: [
			'Renders decorative <div> placeholders with aria-hidden="true", so screen readers skip them.',
			'Set aria-busy="true" on the parent container while loading and pair it with a status announcement when appropriate.'
		],
		focus:
			'Skeleton blocks are not focusable. When prefers-reduced-motion is enabled, the pulse animation stops via motion-reduce:animate-none.'
	},
	tokens: ['surface-subtle', 'border'],
	related: ['spinner', 'progress', 'card', 'table']
};
