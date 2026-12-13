<script lang="ts">
	import { Tabs as BitsTabs } from 'bits-ui';
	import CodeBlock from '#lib/components/ui/CodeBlock.svelte';
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';
	import ThemeSwitcher from '#lib/components/layout/ThemeSwitcher.svelte';
	import { cn } from '#lib/utils/cn.ts';
	import type { DocsExample } from '../types.ts';

	type Props = {
		/** An `?example` import: `import basic from './examples/Basic.svelte?example'`. */
		example: DocsExample;
		/** 'center' for small components, 'start' for wide ones like tables. */
		align?: 'center' | 'start';
		class?: string;
	};

	let { example, align = 'center', class: className = '' }: Props = $props();

	let view = $state('preview');
	const views: TabItem[] = [
		{ value: 'preview', label: 'Preview' },
		{ value: 'code', label: 'Code' }
	];

	const Demo = $derived(example.component);
</script>

<div class={cn('not-prose my-6', className)}>
	<Tabs items={views} bind:value={view} size="sm" listClass="mb-3">
		<BitsTabs.Content value="preview">
			<div class="relative rounded-xl border border-border bg-surface">
				<div class="absolute top-2 right-2 z-10">
					<ThemeSwitcher />
				</div>
				<div
					class={cn(
						'wee-preview-canvas flex min-h-56 w-full p-6 sm:p-10',
						align === 'center' ? 'items-center justify-center' : 'items-start justify-start'
					)}
				>
					<div class={cn('w-full', align === 'center' && 'flex justify-center')}>
						<Demo />
					</div>
				</div>
			</div>
		</BitsTabs.Content>
		<BitsTabs.Content value="code">
			<CodeBlock code={example.code} html={example.html} lang="svelte" />
		</BitsTabs.Content>
	</Tabs>
</div>

<style>
	.wee-preview-canvas {
		background-image: radial-gradient(
			color-mix(in oklab, var(--border) 70%, transparent) 1px,
			transparent 1px
		);
		background-size: 16px 16px;
	}
</style>
