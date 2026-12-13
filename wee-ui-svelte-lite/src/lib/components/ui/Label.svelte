<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Label, type LabelRootProps } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	export type LabelProps = Omit<LabelRootProps, 'class' | 'for' | 'children' | 'child'> & {
		for?: string;
		required?: boolean;
		optional?: boolean;
		disabled?: boolean;
		class?: string;
		children?: Snippet;
	};

	let {
		for: htmlFor,
		required = false,
		optional = false,
		disabled = false,
		class: className = '',
		children,
		...rest
	}: LabelProps = $props();
</script>

<Label.Root
	for={htmlFor}
	data-disabled={disabled ? '' : undefined}
	class={cn(
		'inline-flex items-center gap-1 text-xs font-medium text-foreground select-none',
		'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
		'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
		className
	)}
	{...rest}
>
	{@render children?.()}
	{#if required}
		<span class="text-pop-coral" aria-hidden="true">*</span>
		<span class="sr-only">(required)</span>
	{:else if optional}
		<span class="font-normal text-muted-foreground">(optional)</span>
	{/if}
</Label.Root>
