import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'ButtonGroup',
	slug: 'button-group',
	description: 'Joins adjacent buttons into a seamless horizontal or vertical action bar.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'button-group',
	source: 'src/lib/components/ui/ButtonGroup.svelte',
	importName: 'ButtonGroup',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'orientation',
			type: "'horizontal' | 'vertical'",
			default: "'horizontal'",
			description: 'Stacks buttons side by side or vertically.'
		},
		{
			name: 'divided',
			type: 'boolean',
			default: 'false',
			description:
				'Adds a subtle contrasting divider between joined buttons, useful for primary split actions or ghost toolbars.'
		},
		{
			name: 'aria-label',
			type: 'string',
			description: 'Accessible label for the group when there is no visible heading.'
		},
		{
			name: 'class',
			type: 'string',
			description: 'Extra classes for the group container, merged with cn().'
		},
		{
			name: '...rest',
			type: "Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'role'>",
			description: 'Any other attribute on the group container, such as aria-labelledby or id.'
		}
	],
	snippets: [
		{
			name: 'children',
			type: 'Snippet',
			description: 'Adjacent Button, native button, or anchor elements.'
		}
	],
	dataAttributes: [
		{
			name: 'data-orientation',
			type: "'horizontal' | 'vertical'",
			description: 'Reflects the current orientation on the group container.'
		}
	],
	a11y: {
		keyboard: [
			{ keys: ['Tab'], description: 'Moves focus to the next button in the group.' },
			{ keys: ['Shift', 'Tab'], description: 'Moves focus to the previous button in the group.' },
			{ keys: ['Enter'], description: 'Activates the focused button or link.' },
			{ keys: ['Space'], description: 'Activates the focused button.' }
		],
		aria: [
			'Renders a native <div role="group"> so screen readers announce the buttons as one logical group.',
			'Pass aria-label or aria-labelledby when the group has no nearby heading.',
			'Icon-only buttons inside the group still need their own aria-label.'
		],
		focus:
			'Focus rings are raised above neighboring buttons (z-10) so shared borders never clip them.'
	},
	tokens: ['primary', 'primary-foreground', 'surface', 'surface-subtle', 'border', 'foreground'],
	related: ['button', 'toggle']
};
