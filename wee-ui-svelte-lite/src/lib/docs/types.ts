/** Shared types for the /docs site. Component pages describe themselves with `ComponentMeta`. */

export const componentCategories = [
	{ id: 'forms', label: 'Forms & Input' },
	{ id: 'overlay', label: 'Overlay' },
	{ id: 'feedback', label: 'Feedback' },
	{ id: 'navigation', label: 'Navigation' },
	{ id: 'display', label: 'Data Display' }
] as const;

export type ComponentCategory = (typeof componentCategories)[number]['id'];

export type Tier = 'lite' | 'pro';

export type ApiRow = {
	name: string;
	type: string;
	default?: string;
	required?: boolean;
	description: string;
};

export type KeyboardRow = {
	/** Keys pressed together, for example ['Shift', 'Tab']. */
	keys: string[];
	description: string;
};

export type ComponentMeta = {
	/** Display name, for example 'Button'. */
	title: string;
	/** URL segment and folder name under src/routes/docs/components/, for example 'button'. */
	slug: string;
	/** One sentence shown under the title and in the sidebar search. */
	description: string;
	category: ComponentCategory;
	tier: Tier;
	/** jsrepo item name from registry/*.ts, used by the install tabs. */
	registryItem: string;
	/** Source file path relative to wee-ui-svelte-lite/, used for the GitHub link. */
	source: string;
	/** Name exported from '#lib/components/ui/index.ts', for the usage snippet. */
	importName?: string;
	/** Bits UI docs page when the component is built on it. */
	bitsUi?: string;
	/** npm packages the Manual tab tells people to install. */
	dependencies?: string[];
	/** Other registry items this one needs (for example 'cn'). */
	registryDependencies?: string[];
	props: ApiRow[];
	snippets?: ApiRow[];
	events?: ApiRow[];
	/** Data attributes that can be used for styling, for example data-state. */
	dataAttributes?: ApiRow[];
	a11y: {
		keyboard?: KeyboardRow[];
		/** Roles and ARIA attributes, one sentence each. */
		aria?: string[];
		/** How focus moves, in a sentence or two. */
		focus?: string;
	};
	/** Theme token names (without --color-), for example 'primary' or 'surface'. */
	tokens: string[];
	/** Slugs of related component pages. */
	related?: string[];
};

/** What an `?example` import gives: the live component plus its highlighted source. */
export type DocsExample = {
	component: import('svelte').Component;
	code: string;
	html: string;
};

/** What a `?highlight` import gives. */
export type DocsSource = {
	code: string;
	html: string;
};

export type DocsLink = {
	title: string;
	href: string;
	description?: string;
	badge?: string;
	disabled?: boolean;
};

export type DocsNavGroup = {
	label: string;
	items: DocsLink[];
};
