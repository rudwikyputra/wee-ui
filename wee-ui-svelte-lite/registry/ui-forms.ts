import type { RegistryItem } from 'jsrepo/config';

// UI: form and input components (Fase 1 adds here)
export const uiForms: RegistryItem[] = [
	{
		name: 'button',
		type: 'ui',
		title: 'Button',
		description: 'Tactile button/anchor component with 5 variants and 4 sizes',
		categories: ['ui', 'primitives'],
		files: [{ path: 'src/lib/components/ui/Button.svelte' }]
	},
	{
		name: 'input',
		type: 'ui',
		title: 'Input',
		description:
			'Bindable Svelte 5 input with label, hint, error state, and leading/trailing snippets',
		categories: ['ui', 'forms'],
		files: [{ path: 'src/lib/components/ui/Input.svelte' }]
	}
];
