<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Tabs } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	export type TabItem = {
		value: string;
		label: string;
		badge?: string;
		disabled?: boolean;
	};

	type TabsSize = 'sm' | 'md';

	type Props = {
		value?: string;
		items: TabItem[];
		size?: TabsSize;
		onValueChange?: (value: string) => void;
		children?: Snippet;
		listClass?: string;
		class?: string;
	};

	let {
		value = $bindable(''),
		items,
		size = 'md',
		onValueChange,
		children,
		listClass = '',
		class: className = ''
	}: Props = $props();
</script>

<Tabs.Root bind:value {onValueChange} class={cn('w-full', className)}>
	<Tabs.List
		class={cn(
			'inline-flex items-center gap-1 rounded-lg border border-border bg-surface-subtle p-1',
			listClass
		)}
	>
		{#each items as item (item.value)}
			<Tabs.Trigger
				value={item.value}
				disabled={item.disabled}
				class={cn(
					'inline-flex cursor-pointer items-center gap-1.5 rounded-md font-medium text-muted-foreground transition-all duration-150 select-none hover:text-foreground active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-surface data-[state=active]:text-foreground data-[state=active]:shadow-xs',
					size === 'sm' ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-xs'
				)}
			>
				<span>{item.label}</span>
				{#if item.badge}
					<span
						class="inline-flex items-center rounded-full bg-primary/12 px-1.5 py-0.5 text-[10px] leading-none font-semibold text-primary"
					>
						{item.badge}
					</span>
				{/if}
			</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{@render children?.()}
</Tabs.Root>
