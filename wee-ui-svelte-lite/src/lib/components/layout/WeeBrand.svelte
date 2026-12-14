<script lang="ts" module>
	export type WeeBrandEdition = 'core' | 'lite' | 'pro' | 'saas';
</script>

<script lang="ts">
	import iconDark from '#lib/assets/brand/wee-icon-dark.svg';
	import iconLight from '#lib/assets/brand/wee-icon-light.svg';
	import wordmarkCoreDark from '#lib/assets/brand/wee-ui-dark.svg';
	import wordmarkCoreLight from '#lib/assets/brand/wee-ui-light.svg';
	import wordmarkLiteDark from '#lib/assets/brand/wee-ui-lite-dark.svg';
	import wordmarkLiteLight from '#lib/assets/brand/wee-ui-lite-light.svg';
	import wordmarkProDark from '#lib/assets/brand/wee-ui-pro-dark.svg';
	import wordmarkProLight from '#lib/assets/brand/wee-ui-pro-light.svg';
	import wordmarkSaasDark from '#lib/assets/brand/wee-ui-saas-dark.svg';
	import wordmarkSaasLight from '#lib/assets/brand/wee-ui-saas-light.svg';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		edition?: WeeBrandEdition;
		iconOnly?: boolean;
		class?: string;
		alt?: string;
	};

	let { edition = 'lite', iconOnly = false, class: className = '', alt }: Props = $props();

	const wordmarkAssets: Record<WeeBrandEdition, { light: string; dark: string; label: string }> = {
		core: { light: wordmarkCoreLight, dark: wordmarkCoreDark, label: 'Wee UI' },
		lite: { light: wordmarkLiteLight, dark: wordmarkLiteDark, label: 'Wee UI Lite' },
		pro: { light: wordmarkProLight, dark: wordmarkProDark, label: 'Wee UI Pro' },
		saas: { light: wordmarkSaasLight, dark: wordmarkSaasDark, label: 'Wee UI SaaS' }
	};

	const resolvedLight = $derived(iconOnly ? iconLight : wordmarkAssets[edition].light);
	const resolvedDark = $derived(iconOnly ? iconDark : wordmarkAssets[edition].dark);
	const resolvedAlt = $derived(alt ?? (iconOnly ? 'Wee UI' : wordmarkAssets[edition].label));
</script>

<span class={cn('inline-flex shrink-0 items-center select-none', className)}>
	<img
		src={resolvedLight}
		alt={resolvedAlt}
		class={cn('block dark:hidden', iconOnly ? 'h-8 w-8' : 'h-8 w-auto')}
	/>
	<img
		src={resolvedDark}
		alt={resolvedAlt}
		class={cn('hidden dark:block', iconOnly ? 'h-8 w-8' : 'h-8 w-auto')}
	/>
</span>
