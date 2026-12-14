<script lang="ts" module>
	export type ButtonGroupOrientation = 'horizontal' | 'vertical';
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils/cn.js';

	type Props = Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'role'> & {
		orientation?: ButtonGroupOrientation;
		divided?: boolean;
		'aria-label'?: string;
		class?: string;
		children?: Snippet;
	};

	let {
		orientation = 'horizontal',
		divided = false,
		'aria-label': ariaLabel,
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

<div
	role="group"
	aria-label={ariaLabel}
	data-orientation={orientation}
	class={cn(
		'inline-flex',
		'[&>*]:focus-visible:relative [&>*]:focus-visible:z-10',
		orientation === 'vertical'
			? [
					'flex-col items-stretch',
					'[&>*:first-child]:rounded-t-lg [&>*:last-child]:rounded-b-lg',
					'[&>*:not(:first-child)]:-mt-px [&>*:not(:first-child)]:rounded-t-none',
					'[&>*:not(:last-child)]:rounded-b-none',
					divided && '[&>*:not(:first-child)]:border-t [&>*:not(:first-child)]:border-t-current/25'
				]
			: [
					'flex-row items-center',
					'[&>*:first-child]:rounded-l-lg [&>*:last-child]:rounded-r-lg',
					'[&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none',
					'[&>*:not(:last-child)]:rounded-r-none',
					divided && '[&>*:not(:first-child)]:border-l [&>*:not(:first-child)]:border-l-current/25'
				],
		className
	)}
	{...rest}
>
	{@render children?.()}
</div>
