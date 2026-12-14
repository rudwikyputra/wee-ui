<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'destructive';
	export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

	type BaseProps = {
		variant?: ButtonVariant;
		size?: ButtonSize;
		class?: string;
		children?: Snippet;
	};

	type ButtonProps = BaseProps &
		Omit<HTMLButtonAttributes, 'class'> & {
			href?: undefined;
		};

	type AnchorProps = BaseProps &
		Omit<HTMLAnchorAttributes, 'class'> & {
			href: string;
		};

	let {
		variant = 'primary',
		size = 'md',
		class: className = '',
		href,
		children,
		...rest
	}: ButtonProps | AnchorProps = $props();

	const variantClasses: Record<ButtonVariant, string> = {
		primary:
			'bg-primary text-primary-foreground border border-transparent hover:brightness-110 focus-visible:ring-primary/40',
		secondary:
			'bg-surface-subtle text-foreground border border-border hover:bg-border/40 focus-visible:ring-border',
		outline:
			'bg-surface text-foreground border border-border hover:bg-surface-subtle focus-visible:ring-primary/30',
		ghost:
			'bg-transparent text-muted-foreground border border-transparent hover:bg-surface-subtle hover:text-foreground focus-visible:ring-border',
		destructive:
			'bg-pop-coral text-white border border-transparent hover:brightness-110 focus-visible:ring-pop-coral/40'
	};

	const sizeClasses: Record<ButtonSize, string> = {
		sm: 'h-8 px-3 text-xs gap-1.5',
		md: 'h-9 px-4 text-sm gap-2',
		lg: 'h-11 px-5 text-sm gap-2',
		icon: 'h-9 w-9 p-0'
	};

	const classes = $derived(
		cn(
			'inline-flex items-center justify-center rounded-lg font-medium select-none cursor-pointer',
			'transition-all duration-150 active:scale-[0.98]',
			'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
			'disabled:pointer-events-none disabled:opacity-50',
			variantClasses[variant],
			sizeClasses[size],
			className
		)
	);
</script>

{#if href}
	<a {href} class={classes} {...rest as HTMLAnchorAttributes}>
		{@render children?.()}
	</a>
{:else}
	<button
		type={(rest as HTMLButtonAttributes).type ?? 'button'}
		class={classes}
		{...rest as HTMLButtonAttributes}
	>
		{@render children?.()}
	</button>
{/if}
