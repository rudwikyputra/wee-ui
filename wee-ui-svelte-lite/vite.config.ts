import process from 'node:process';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import { docsCode } from './vite/docs-code.ts';

const rawBase = process.argv.includes('dev') ? '' : (process.env.BASE_PATH ?? '');
const basePath = (rawBase && rawBase.startsWith('/') ? rawBase.replace(/\/$/, '') : '') as
	'' | `/${string}`;

export default defineConfig({
	plugins: [
		tailwindcss(),
		docsCode(),
		mdsvex({
			extensions: ['.svx'],
			heading_ids: true,
			// Markdown elements replaced by docs components (code fences get a copy button)
			components: '#lib/docs/markdown.ts',
			// Root links like [Installation](/docs/installation) get the GitHub Pages base path
			links: { base: { import: 'resolve', from: '$app/paths' } }
		}),
		sveltekit({
			extensions: ['.svelte', '.svx'],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: '404.html',
				strict: true
			}),
			paths: {
				base: basePath,
				relative: false
			}
		})
	]
});
