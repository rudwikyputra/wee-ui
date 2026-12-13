import { resolve } from '$app/paths';

const basePrefix = resolve('').replace(/\/$/, '');

/** Adds the deploy base path (for example /wee-ui on GitHub Pages) to a root path. */
export function withBase(path: string): string {
	return `${basePrefix}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Removes the deploy base path from a pathname. */
export function withoutBase(pathname: string): string {
	if (basePrefix && pathname.startsWith(basePrefix)) {
		return pathname.slice(basePrefix.length) || '/';
	}
	return pathname;
}

export const repoUrl = 'https://github.com/rudwikyputra/wee-ui';
export const registryUrl = 'https://rudwikyputra.github.io/wee-ui/r';

/** GitHub link for a file inside wee-ui-svelte-lite/. */
export function sourceUrl(path: string): string {
	return `${repoUrl}/blob/main/wee-ui-svelte-lite/${path}`;
}
