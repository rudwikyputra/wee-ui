import type { RegistryItem } from 'jsrepo/config';

// Foundation: utilities, stores, tokens and config
export const foundation: RegistryItem[] = [
	{
		name: 'cn',
		type: 'utils',
		title: 'Class Merge Utility',
		description: 'clsx + tailwind-merge class merging helper',
		add: 'when-needed',
		files: [{ path: 'src/lib/utils/cn.ts' }]
	},
	{
		name: 'theme',
		type: 'stores',
		title: 'Theme State Store',
		description: 'Svelte 5 runes light/dark/system theme store with localStorage persistence',
		add: 'optionally-on-init',
		files: [{ path: 'src/lib/stores/theme.svelte.ts' }]
	},
	{
		name: 'tokens',
		type: 'styles',
		title: 'Playful Minimalism Theme Tokens',
		description:
			'Tailwind CSS v4 @theme & CSS variables for Light (Warm Paper) and Dark (Deep Charcoal)',
		add: 'optionally-on-init',
		files: [{ path: 'src/app.css' }]
	},
	{
		name: 'navigation',
		type: 'config',
		title: 'Navigation Config',
		description: 'Sidebar menu sections and page title metadata',
		add: 'when-needed',
		files: [{ path: 'src/lib/config/navigation.ts' }]
	}
];
