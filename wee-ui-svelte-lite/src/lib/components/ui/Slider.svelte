<script lang="ts" module>
	export type SliderType = 'single' | 'multiple';
	export type SliderOrientation = 'horizontal' | 'vertical';
</script>

<script lang="ts">
	import { Slider as BitsSlider, type ThumbItem, type TickItem } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	type BaseProps = {
		min?: number;
		max?: number;
		step?: number;
		orientation?: SliderOrientation;
		showTicks?: boolean;
		showValue?: boolean;
		label?: string;
		formatValue?: (val: number) => string;
		disabled?: boolean;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		class?: string;
	};

	type SingleProps = BaseProps & {
		type?: 'single';
		value?: number;
		onValueChange?: (value: number) => void;
		onValueCommit?: (value: number) => void;
	};

	type MultipleProps = BaseProps & {
		type: 'multiple';
		value?: number[];
		onValueChange?: (value: number[]) => void;
		onValueCommit?: (value: number[]) => void;
	};

	type Props = SingleProps | MultipleProps;

	let {
		type = 'single',
		value = $bindable(),
		min = 0,
		max = 100,
		step = 1,
		orientation = 'horizontal',
		showTicks = false,
		showValue = false,
		label,
		formatValue,
		disabled = false,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		onValueChange,
		onValueCommit,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const sliderId = $derived(id ?? uid);
	const labelId = $derived(label ? `${sliderId}-label` : undefined);
	const isVertical = $derived(orientation === 'vertical');
	const defaultMultipleValue = $derived([min, max]);

	function getSingleValue(): number {
		if (typeof value === 'number' && Number.isFinite(value)) {
			return value;
		}
		return min;
	}

	function setSingleValue(next: number) {
		value = next;
	}

	function getMultipleValue(): number[] {
		if (Array.isArray(value) && value.length > 0) {
			return value;
		}
		return defaultMultipleValue;
	}

	function setMultipleValue(next: number[]) {
		value = next;
	}

	function handleSingleValueChange(next: number) {
		(onValueChange as ((v: number) => void) | undefined)?.(next);
	}

	function handleSingleValueCommit(next: number) {
		(onValueCommit as ((v: number) => void) | undefined)?.(next);
	}

	function handleMultipleValueChange(next: number[]) {
		(onValueChange as ((v: number[]) => void) | undefined)?.(next);
	}

	function handleMultipleValueCommit(next: number[]) {
		(onValueCommit as ((v: number[]) => void) | undefined)?.(next);
	}

	function format(val: number): string {
		return formatValue ? formatValue(val) : String(val);
	}

	const formattedValue = $derived.by(() => {
		if (type === 'multiple') {
			const vals = getMultipleValue();
			if (vals.length === 2) {
				return `${format(vals[0])} – ${format(vals[1])}`;
			}
			return vals.map(format).join(', ');
		}
		return format(getSingleValue());
	});

	const rootClass = $derived(
		cn(
			'relative flex touch-none select-none',
			isVertical ? 'h-44 w-4 flex-col items-center' : 'h-4 w-full items-center',
			'data-disabled:pointer-events-none'
		)
	);
</script>

{#snippet sliderBody(tickItems: TickItem[], thumbItems: ThumbItem[])}
	<span
		class={cn(
			'relative block overflow-hidden rounded-full border border-border bg-surface-subtle',
			isVertical ? 'h-44 w-2' : 'h-2 w-full'
		)}
	>
		<BitsSlider.Range
			class={cn('rounded-full bg-primary', isVertical ? 'inset-x-0' : 'inset-y-0')}
		/>
	</span>

	{#if showTicks}
		{#each tickItems as tick (tick.index)}
			<BitsSlider.Tick
				index={tick.index}
				class={cn(
					'pointer-events-none rounded-full bg-border transition-colors data-bounded:bg-primary',
					isVertical ? 'left-full ml-0.5 h-0.5 w-1.5' : 'top-full mt-0.5 h-1.5 w-0.5'
				)}
			/>
		{/each}
	{/if}

	{#each thumbItems as thumb (thumb.index)}
		{@const thumbCount = thumbItems.length}
		{@const thumbSuffix =
			thumbCount > 1
				? thumb.index === 0
					? 'minimum'
					: thumb.index === thumbCount - 1
						? 'maximum'
						: `thumb ${thumb.index + 1}`
				: undefined}
		{@const thumbAriaLabel = ariaLabel
			? thumbSuffix
				? `${ariaLabel} (${thumbSuffix})`
				: ariaLabel
			: label && thumbSuffix
				? `${label} (${thumbSuffix})`
				: undefined}
		{@const thumbAriaLabelledby = !thumbAriaLabel && labelId ? labelId : undefined}
		<BitsSlider.Thumb
			index={thumb.index}
			aria-label={thumbAriaLabel}
			aria-labelledby={thumbAriaLabelledby}
			aria-describedby={ariaDescribedby}
			class={cn(
				'z-10 block h-4 w-4 cursor-grab rounded-full border-2 border-primary bg-surface shadow-sm transition-transform duration-150 select-none',
				'hover:scale-110 active:cursor-grabbing data-active:scale-110',
				'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
				'data-disabled:pointer-events-none'
			)}
		/>
	{/each}
{/snippet}

<div
	class={cn(
		isVertical ? 'inline-flex flex-col items-center gap-2' : 'w-full space-y-2',
		disabled && 'pointer-events-none opacity-50',
		className
	)}
>
	{#if isVertical}
		{#if label}
			<span id={labelId} class="text-xs font-medium text-foreground select-none">
				{label}
			</span>
		{/if}
	{:else if label || showValue}
		<div class="flex items-center justify-between gap-2">
			{#if label}
				<span id={labelId} class="text-xs font-medium text-foreground select-none">
					{label}
				</span>
			{/if}
			{#if showValue}
				<span class="ml-auto font-mono text-xs text-muted-foreground tabular-nums">
					{formattedValue}
				</span>
			{/if}
		</div>
	{/if}

	<div class={cn(showTicks && (isVertical ? 'px-2.5' : 'pb-2.5'))}>
		{#if type === 'multiple'}
			<BitsSlider.Root
				id={sliderId}
				type="multiple"
				bind:value={getMultipleValue, setMultipleValue}
				{min}
				{max}
				{step}
				{orientation}
				{disabled}
				onValueChange={handleMultipleValueChange}
				onValueCommit={handleMultipleValueCommit}
				class={rootClass}
			>
				{#snippet children({ tickItems, thumbItems })}
					{@render sliderBody(tickItems, thumbItems)}
				{/snippet}
			</BitsSlider.Root>
		{:else}
			<BitsSlider.Root
				id={sliderId}
				type="single"
				bind:value={getSingleValue, setSingleValue}
				{min}
				{max}
				{step}
				{orientation}
				{disabled}
				onValueChange={handleSingleValueChange}
				onValueCommit={handleSingleValueCommit}
				class={rootClass}
			>
				{#snippet children({ tickItems, thumbItems })}
					{@render sliderBody(tickItems, thumbItems)}
				{/snippet}
			</BitsSlider.Root>
		{/if}
	</div>

	{#if isVertical && showValue}
		<span class="font-mono text-xs text-muted-foreground tabular-nums">
			{formattedValue}
		</span>
	{/if}
</div>
