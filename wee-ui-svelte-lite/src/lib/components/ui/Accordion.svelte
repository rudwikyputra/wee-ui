<script lang="ts" module>
	export type AccordionItem = {
		value: string;
		title: string;
		/** Plain-text body. Use the `content` snippet for richer markup. */
		content?: string;
		disabled?: boolean;
	};

	export type AccordionType = 'single' | 'multiple';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Accordion } from 'bits-ui';
	import { slide } from 'svelte/transition';
	import { ChevronDown } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		items: AccordionItem[];
		type?: AccordionType;
		/** Open item(s): a string for `single`, a string[] for `multiple`. Bindable. */
		value?: string | string[];
		disabled?: boolean;
		onValueChange?: (value: string | string[]) => void;
		/** Custom body for each item. Falls back to `item.content`. */
		content?: Snippet<[AccordionItem]>;
		class?: string;
	};

	let {
		items,
		type = 'single',
		value = $bindable(type === 'multiple' ? [] : ''),
		disabled = false,
		onValueChange,
		content,
		class: className = ''
	}: Props = $props();

	const singleValue = $derived(typeof value === 'string' ? value : (value[0] ?? ''));
	const multipleValue = $derived(Array.isArray(value) ? value : value ? [value] : []);

	function handleChange(next: string | string[]) {
		value = next;
		onValueChange?.(next);
	}

	const rootClass = $derived(
		cn('w-full divide-y divide-border rounded-xl border border-border bg-surface', className)
	);
</script>

{#snippet itemsList()}
	{#each items as item (item.value)}
		<Accordion.Item value={item.value} disabled={item.disabled} class="group/item">
			<Accordion.Header level={3}>
				<Accordion.Trigger
					class={cn(
						'flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-foreground transition-all duration-150',
						'hover:bg-surface-subtle/60 active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none focus-visible:ring-inset',
						'group-first/item:rounded-t-xl group-last/item:data-[state=closed]:rounded-b-xl',
						'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:active:scale-100'
					)}
				>
					<span>{item.title}</span>
					<ChevronDown
						class="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]/item:rotate-180"
						aria-hidden="true"
					/>
				</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Content forceMount>
				{#snippet child({ props, open })}
					{#if open}
						<div {...props} transition:slide={{ duration: 180 }}>
							<div class="px-4 pb-4 text-sm leading-relaxed text-muted-foreground">
								{#if content}
									{@render content(item)}
								{:else}
									{item.content}
								{/if}
							</div>
						</div>
					{/if}
				{/snippet}
			</Accordion.Content>
		</Accordion.Item>
	{/each}
{/snippet}

{#if type === 'multiple'}
	<Accordion.Root
		type="multiple"
		value={multipleValue}
		onValueChange={handleChange}
		{disabled}
		class={rootClass}
	>
		{@render itemsList()}
	</Accordion.Root>
{:else}
	<Accordion.Root
		type="single"
		value={singleValue}
		onValueChange={handleChange}
		{disabled}
		class={rootClass}
	>
		{@render itemsList()}
	</Accordion.Root>
{/if}
