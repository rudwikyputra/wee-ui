<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Collapsible } from 'bits-ui';
	import { slide } from 'svelte/transition';
	import { ChevronDown } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		/** Whether the content is shown. Bindable. */
		open?: boolean;
		/** Text on the trigger button. Ignored when `trigger` is set. */
		label?: string;
		/** Shows a chevron on the trigger that turns when open. */
		icon?: boolean;
		disabled?: boolean;
		onOpenChange?: (open: boolean) => void;
		/** Custom trigger content (text, icons). It is rendered inside the trigger button. */
		trigger?: Snippet<[{ open: boolean }]>;
		/** The content that opens and closes. */
		children?: Snippet;
		triggerClass?: string;
		contentClass?: string;
		class?: string;
	};

	let {
		open = $bindable(false),
		label = 'Toggle',
		icon = false,
		disabled = false,
		onOpenChange,
		trigger,
		children,
		triggerClass = '',
		contentClass = '',
		class: className = ''
	}: Props = $props();
</script>

<Collapsible.Root bind:open {onOpenChange} {disabled} class={cn('w-full', className)}>
	<Collapsible.Trigger
		class={cn(
			'group inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground transition-all duration-150',
			'hover:bg-surface-subtle active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
			'disabled:pointer-events-none disabled:opacity-50',
			triggerClass
		)}
	>
		{#if trigger}
			{@render trigger({ open })}
		{:else}
			<span>{label}</span>
		{/if}
		{#if icon}
			<ChevronDown
				class="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
				aria-hidden="true"
			/>
		{/if}
	</Collapsible.Trigger>
	<Collapsible.Content forceMount>
		{#snippet child({ props, open: isOpen })}
			{#if isOpen}
				<div {...props} transition:slide={{ duration: 180 }}>
					<div class={cn('pt-2', contentClass)}>
						{@render children?.()}
					</div>
				</div>
			{/if}
		{/snippet}
	</Collapsible.Content>
</Collapsible.Root>
