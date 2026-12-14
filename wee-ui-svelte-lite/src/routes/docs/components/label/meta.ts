import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Label',
	slug: 'label',
	description:
		'An accessible form label with required, optional and disabled states, built on Bits UI Label.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'label',
	source: 'src/lib/components/ui/Label.svelte',
	importName: 'Label',
	bitsUi: 'https://bits-ui.com/docs/components/label',
	dependencies: ['bits-ui', 'clsx', 'tailwind-merge'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'for',
			type: 'string',
			description: 'ID of the form control this label describes.'
		},
		{
			name: 'required',
			type: 'boolean',
			default: 'false',
			description:
				'Shows a coral asterisk and screen-reader "(required)" text. Takes precedence over optional.'
		},
		{
			name: 'optional',
			type: 'boolean',
			default: 'false',
			description: 'Shows a muted "(optional)" tag when required is false.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Applies muted opacity, a not-allowed cursor and data-disabled.'
		},
		{ name: 'class', type: 'string', description: 'Extra classes, merged with cn().' },
		{
			name: '...rest',
			type: "Omit<LabelRootProps, 'class' | 'for' | 'children' | 'child'>",
			description: 'Any other attribute passed to Bits UI Label.Root, such as id, form or onclick.'
		}
	],
	snippets: [{ name: 'children', type: 'Snippet', description: 'Label text and any inline icon.' }],
	dataAttributes: [
		{
			name: 'data-label-root',
			type: "''",
			description: 'Set by Bits UI on the root <label> element.'
		},
		{
			name: 'data-disabled',
			type: "''",
			description: 'Set when disabled is true.'
		}
	],
	a11y: {
		aria: [
			'Renders a native <label> element via Bits UI Label.Root and links it to the control matching for.',
			'The required asterisk uses aria-hidden="true" alongside screen-reader "(required)" text.',
			'Double-clicking the label prevents accidental text selection through Bits UI.'
		],
		focus:
			'Labels are not focusable; clicking the label moves focus to or toggles the linked control.'
	},
	tokens: ['foreground', 'muted-foreground', 'pop-coral'],
	related: ['input', 'textarea', 'field']
};
