<script lang="ts" module>
	export type SwitchSize = 'sm' | 'md';
</script>

<script lang="ts">
	import { Switch } from 'bits-ui';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		checked?: boolean;
		size?: SwitchSize;
		label?: string;
		description?: string;
		disabled?: boolean;
		name?: string;
		value?: string;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		onCheckedChange?: (checked: boolean) => void;
		class?: string;
	};

	let {
		checked = $bindable(false),
		size = 'md',
		label,
		description,
		disabled = false,
		name,
		value = 'on',
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		onCheckedChange,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const switchId = $derived(id ?? uid);
	const descriptionId = $derived(description ? `${switchId}-description` : undefined);
	const describedBy = $derived(
		[ariaDescribedby, descriptionId].filter(Boolean).join(' ') || undefined
	);

	const sizeClasses: Record<SwitchSize, { track: string; thumb: string }> = {
		sm: {
			track: 'h-5 w-9',
			thumb: 'h-4 w-4 translate-x-0 data-[state=checked]:translate-x-4'
		},
		md: {
			track: 'h-6 w-11',
			thumb: 'h-5 w-5 translate-x-0 data-[state=checked]:translate-x-5'
		}
	};
</script>

{#snippet control(rootClass?: string)}
	<Switch.Root
		id={switchId}
		bind:checked
		{disabled}
		{name}
		{value}
		{onCheckedChange}
		aria-label={ariaLabel}
		aria-describedby={describedBy}
		class={cn(
			'inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-border p-px transition-colors duration-150 select-none',
			'active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
			'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
			'data-[state=checked]:bg-primary',
			sizeClasses[size].track,
			rootClass
		)}
	>
		<Switch.Thumb
			class={cn(
				'pointer-events-none block rounded-full bg-white shadow-xs transition-transform duration-150',
				sizeClasses[size].thumb
			)}
		/>
	</Switch.Root>
{/snippet}

{#if label || description}
	<div class={cn('flex gap-3', description ? 'items-start' : 'items-center', className)}>
		{@render control()}
		<div class={cn('grid gap-0.5', description && size === 'md' && 'pt-0.5')}>
			{#if label}
				<label
					for={switchId}
					class={cn(
						'text-sm leading-5 font-medium text-foreground select-none',
						disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
					)}
				>
					{label}
				</label>
			{/if}
			{#if description}
				<p
					id={descriptionId}
					class={cn('text-xs leading-4 text-muted-foreground', disabled && 'opacity-50')}
				>
					{description}
				</p>
			{/if}
		</div>
	</div>
{:else}
	{@render control(className)}
{/if}
