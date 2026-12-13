import { defineConfig } from 'jsrepo/config';
import { distributed, repository } from 'jsrepo/outputs';
import { fs } from 'jsrepo/providers';
import { blocks } from './registry/blocks.ts';
import { foundation } from './registry/foundation.ts';
import { layout } from './registry/layout.ts';
import { uiDisplay } from './registry/ui-display.ts';
import { uiFeedback } from './registry/ui-feedback.ts';
import { uiForms } from './registry/ui-forms.ts';
import { uiNavigation } from './registry/ui-navigation.ts';
import { uiOverlay } from './registry/ui-overlay.ts';

export default defineConfig({
	registry: {
		name: 'wee-ui-svelte-lite',
		version: '0.1.0',
		description: 'Playful Minimalism dashboard UI kit & blocks for Svelte 5 + Tailwind CSS v4',
		homepage: 'https://rudwikyputra.github.io/wee-ui/',
		repository: 'https://github.com/rudwikyputra/wee-ui',
		excludeDeps: ['svelte', '@sveltejs/kit', 'tailwindcss'],
		outputs: [repository(), distributed({ dir: './static/r' })],
		defaultPaths: {
			ui: 'src/lib/components/ui',
			blocks: 'src/lib/components/blocks',
			layout: 'src/lib/components/layout',
			utils: 'src/lib/utils',
			stores: 'src/lib/stores',
			config: 'src/lib/config',
			styles: 'src'
		},
		items: [
			...foundation,
			...uiForms,
			...uiOverlay,
			...uiFeedback,
			...uiNavigation,
			...uiDisplay,
			...blocks,
			...layout
		]
	},
	providers: [fs()]
});
