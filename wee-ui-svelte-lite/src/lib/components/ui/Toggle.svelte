<script lang="ts" module>
	export type ToggleVariant = 'default' | 'outline';
	export type ToggleSize = 'sm' | 'md' | 'icon';

	export const toggleBaseClasses =
		'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-all duration-150 select-none active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0';

	export const toggleVariantClasses: Record<ToggleVariant, string> = {
		default:
			'border border-transparent bg-transparent text-muted-foreground hover:bg-surface-subtle hover:text-foreground data-[state=on]:border-primary/30 data-[state=on]:bg-primary/12 data-[state=on]:text-primary data-[state=on]:hover:bg-primary/18',
		outline:
			'border border-border bg-surface text-foreground hover:bg-surface-subtle data-[state=on]:border-primary/30 data-[state=on]:bg-primary/12 data-[state=on]:text-primary data-[state=on]:hover:bg-primary/18'
	};

	export const toggleSizeClasses: Record<ToggleSize, string> = {
		sm: 'h-8 gap-1.5 px-2.5 text-xs',
		md: 'h-9 gap-2 px-3.5 text-sm',
		icon: 'h-9 w-9 p-0'
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import { Toggle } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	type Props = Omit<HTMLButtonAttributes, 'class' | 'children' | 'id' | 'disabled'> & {
		pressed?: boolean;
		variant?: ToggleVariant;
		size?: ToggleSize;
		disabled?: boolean;
		onPressedChange?: (pressed: boolean) => void;
		id?: string;
		'aria-label'?: string;
		class?: string;
		children?: Snippet;
	};

	let {
		pressed = $bindable(false),
		variant = 'default',
		size = 'md',
		disabled = false,
		onPressedChange,
		id,
		'aria-label': ariaLabel,
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<Toggle.Root
	bind:pressed
	{id}
	{disabled}
	{onPressedChange}
	aria-label={ariaLabel}
	class={cn(toggleBaseClasses, toggleVariantClasses[variant], toggleSizeClasses[size], className)}
	{...rest}
>
	{@render children?.()}
</Toggle.Root>
