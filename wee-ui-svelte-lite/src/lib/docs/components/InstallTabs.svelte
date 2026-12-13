<script lang="ts">
	import { Tabs as BitsTabs } from 'bits-ui';
	import CodeBlock from '#lib/components/ui/CodeBlock.svelte';
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';
	import { withBase } from '../paths.ts';
	import type { ComponentMeta, DocsSource } from '../types.ts';

	type Props = {
		meta: ComponentMeta;
		/** A `?highlight` import of the component file, shown in the Manual tab. */
		source?: DocsSource;
	};

	let { meta, source }: Props = $props();

	let manager = $state('bun');
	const managers: TabItem[] = [
		{ value: 'bun', label: 'bun' },
		{ value: 'npm', label: 'npm' },
		{ value: 'pnpm', label: 'pnpm' },
		{ value: 'yarn', label: 'yarn' },
		{ value: 'manual', label: 'Manual' }
	];

	const runners: Record<string, string> = {
		bun: 'bunx',
		npm: 'npx',
		pnpm: 'pnpm dlx',
		yarn: 'yarn dlx'
	};

	const installers: Record<string, string> = {
		bun: 'bun add',
		npm: 'npm install',
		pnpm: 'pnpm add',
		yarn: 'yarn add'
	};

	const dependencies = $derived(meta.dependencies ?? []);
	const targetPath = $derived(`src/lib/components/ui/${meta.source.split('/').pop() ?? ''}`);
</script>

<div class="not-prose my-5">
	<Tabs items={managers} bind:value={manager} size="sm" listClass="mb-3">
		{#each Object.entries(runners) as [id, runner] (id)}
			<BitsTabs.Content value={id}>
				<CodeBlock code={`${runner} jsrepo add ${meta.registryItem}`} lang="bash" />
				<p class="mt-2 text-xs text-muted-foreground">
					Run <code class="font-mono">{runner} jsrepo init</code> once first, as shown on the
					<a class="text-primary hover:underline" href={withBase('/docs/installation')}>
						Installation
					</a> page. jsrepo also installs the npm dependencies.
				</p>
			</BitsTabs.Content>
		{/each}
		<BitsTabs.Content value="manual">
			<ol class="space-y-4 text-sm text-foreground">
				{#if dependencies.length > 0}
					<li class="space-y-2">
						<p>1. Install the dependencies.</p>
						<CodeBlock code={`${installers.bun} ${dependencies.join(' ')}`} lang="bash" />
					</li>
				{/if}
				<li class="space-y-2">
					<p>
						{dependencies.length > 0 ? '2.' : '1.'} Copy the
						<a class="text-primary hover:underline" href={withBase('/docs/installation#manual')}>
							<code class="font-mono">cn</code> helper
						</a>
						if you don't have it yet, then save this file as
						<code class="font-mono">{targetPath}</code>.
					</p>
					{#if source}
						<CodeBlock code={source.code} html={source.html} title={targetPath} />
					{/if}
				</li>
			</ol>
		</BitsTabs.Content>
	</Tabs>
</div>
