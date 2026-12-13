import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Button',
	slug: 'button',
	description: 'A tactile button that presses down on click, or a link styled as a button.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'button',
	source: 'src/lib/components/ui/Button.svelte',
	importName: 'Button',
	dependencies: ['clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'variant',
			type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'",
			default: "'primary'",
			description: 'Visual style.'
		},
		{
			name: 'size',
			type: "'sm' | 'md' | 'lg' | 'icon'",
			default: "'md'",
			description: "Height and padding. Use 'icon' for a square icon-only button."
		},
		{
			name: 'href',
			type: 'string',
			description: 'Renders an <a> instead of a <button>. Anchor attributes are passed through.'
		},
		{
			name: 'type',
			type: "'button' | 'submit' | 'reset'",
			default: "'button'",
			description: "Native button type. Set 'submit' inside forms."
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Fades the button and ignores clicks.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: 'HTMLButtonAttributes | HTMLAnchorAttributes',
			description: 'Any other attribute, such as onclick or aria-label.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'Label and icons.' }],
	a11y: {
		keyboard: [
			{ keys: ['Enter'], description: 'Activates the button or follows the link.' },
			{ keys: ['Space'], description: 'Activates the button.' },
			{ keys: ['Tab'], description: 'Moves focus to the next focusable element.' }
		],
		aria: [
			'Renders a native <button>, or a native <a> when href is set, so roles come for free.',
			"Icon-only buttons (size 'icon') need an aria-label."
		],
		focus: 'A 2px focus ring shows only for keyboard focus (focus-visible).'
	},
	tokens: ['primary', 'primary-foreground', 'surface', 'surface-subtle', 'border', 'pop-coral'],
	related: ['badge', 'input']
};
