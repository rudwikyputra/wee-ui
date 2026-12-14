import type { ComponentMeta } from '#lib/docs/types.ts';

export const meta: ComponentMeta = {
	title: 'Tag Input',
	slug: 'tag-input',
	description:
		'A multi-tag text input supporting Enter or comma to add, Backspace to remove, and max tag limits.',
	category: 'forms',
	tier: 'lite',
	registryItem: 'tag-input',
	source: 'src/lib/components/ui/TagInput.svelte',
	importName: 'TagInput',
	dependencies: ['clsx', 'tailwind-merge', 'lucide-svelte'],
	registryDependencies: ['cn'],
	props: [
		{
			name: 'tags',
			type: 'string[]',
			default: '[]',
			description: 'Current list of tags. Bindable: use bind:tags.'
		},
		{
			name: 'maxTags',
			type: 'number',
			description: 'Maximum number of tags allowed. Shows a counter when label is set.'
		},
		{ name: 'label', type: 'string', description: 'Visible label linked to the input.' },
		{ name: 'hint', type: 'string', description: 'Help text below the field.' },
		{
			name: 'error',
			type: 'string',
			description: 'Error text. Turns the border coral and replaces the hint.'
		},
		{
			name: 'placeholder',
			type: 'string',
			default: "'Add tag...'",
			description: 'Placeholder shown when no tags are present.'
		},
		{
			name: 'disabled',
			type: 'boolean',
			default: 'false',
			description: 'Disables adding or removing tags.'
		},
		{
			name: 'id',
			type: 'string',
			description: 'Input id. A unique one is generated when omitted.'
		},
		{ name: 'name', type: 'string', description: 'Form field name.' },
		{
			name: 'onTagsChange',
			type: '(tags: string[]) => void',
			description: 'Called whenever tags are added or removed.'
		},
		{ name: 'class', type: 'string', description: 'Classes for the outer wrapper.' }
	],
	a11y: {
		keyboard: [
			{ keys: ['Enter', ','], description: 'Adds the current input text as a tag.' },
			{ keys: ['Backspace'], description: 'Removes the last tag when the input is empty.' },
			{
				keys: ['Tab'],
				description: 'Moves focus between the tag remove buttons and the text input.'
			}
		],
		aria: [
			'The container uses role="group" with an accessible label.',
			'Each tag remove button has an explicit aria-label naming the tag.',
			'Errors set aria-invalid and link to the error message via aria-describedby.'
		],
		focus: 'The whole field shows a 2px ring while the inner input has focus.'
	},
	tokens: [
		'surface',
		'surface-subtle',
		'border',
		'foreground',
		'muted-foreground',
		'primary',
		'pop-coral'
	],
	related: ['input', 'badge']
};
