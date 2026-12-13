// Types for the `?example` and `?highlight` imports provided by vite/docs-code.ts.

declare module '*.svelte?example' {
	const example: import('#lib/docs/types.ts').DocsExample;
	export default example;
}

declare module '*.svelte?highlight' {
	const source: import('#lib/docs/types.ts').DocsSource;
	export default source;
}

declare module '*.ts?highlight' {
	const source: import('#lib/docs/types.ts').DocsSource;
	export default source;
}
