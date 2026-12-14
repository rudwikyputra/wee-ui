<script lang="ts">
	import { type DateValue, getLocalTimeZone, today } from '@internationalized/date';
	import { DatePicker } from 'bits-ui';
	import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		value?: DateValue | undefined;
		placeholder?: DateValue | undefined;
		open?: boolean;
		minValue?: DateValue;
		maxValue?: DateValue;
		isDateDisabled?: (date: DateValue) => boolean;
		isDateUnavailable?: (date: DateValue) => boolean;
		locale?: string;
		weekdayFormat?: 'narrow' | 'short' | 'long';
		label?: string;
		hint?: string;
		error?: string;
		disabled?: boolean;
		readonly?: boolean;
		clearable?: boolean;
		id?: string;
		name?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean;
		onValueChange?: (value: DateValue | undefined) => void;
		class?: string;
	};

	let {
		value = $bindable<DateValue | undefined>(undefined),
		placeholder = $bindable<DateValue | undefined>(undefined),
		open = $bindable(false),
		minValue,
		maxValue,
		isDateDisabled,
		isDateUnavailable,
		locale = 'en-US',
		weekdayFormat = 'short',
		label,
		hint,
		error,
		disabled = false,
		readonly = false,
		clearable = false,
		id,
		name,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		'aria-invalid': ariaInvalid,
		onValueChange,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const pickerId = $derived(id ?? uid);
	const messageId = $derived(error ? `${pickerId}-error` : hint ? `${pickerId}-hint` : undefined);
	const describedBy = $derived([ariaDescribedby, messageId].filter(Boolean).join(' ') || undefined);
	const isInvalid = $derived(Boolean(error) || Boolean(ariaInvalid));

	const isTodayDisabled = $derived.by(() => {
		if (disabled || readonly) return true;
		const t = today(getLocalTimeZone());
		if (minValue && t.compare(minValue) < 0) return true;
		if (maxValue && t.compare(maxValue) > 0) return true;
		if (isDateDisabled?.(t)) return true;
		if (isDateUnavailable?.(t)) return true;
		return false;
	});

	function selectToday() {
		if (isTodayDisabled) return;
		const t = today(getLocalTimeZone());
		value = t;
		placeholder = t;
		onValueChange?.(t);
		open = false;
	}

	function clearValue() {
		if (disabled || readonly) return;
		value = undefined;
		onValueChange?.(undefined);
	}
</script>

<div class={cn('space-y-1.5', className)}>
	<DatePicker.Root
		bind:value
		bind:placeholder
		bind:open
		{minValue}
		{maxValue}
		{isDateDisabled}
		{isDateUnavailable}
		{locale}
		{weekdayFormat}
		{disabled}
		{readonly}
		calendarLabel={label || 'Date'}
		errorMessageId={error ? `${pickerId}-error` : undefined}
		{onValueChange}
	>
		{#if label}
			<DatePicker.Label
				class={cn(
					'block w-fit text-xs font-medium text-foreground select-none',
					'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50'
				)}
			>
				{label}
			</DatePicker.Label>
		{/if}

		<DatePicker.Input id={pickerId} name={name ?? ''}>
			{#snippet child({ props, segments })}
				{@const mergedDescribedBy =
					[props['aria-describedby'] as string | undefined, describedBy]
						.filter(Boolean)
						.join(' ') || undefined}
				{@const fieldInvalid = isInvalid || props['data-invalid'] !== undefined}
				<div
					{...props}
					aria-label={ariaLabel}
					aria-describedby={mergedDescribedBy}
					aria-invalid={fieldInvalid ? true : undefined}
					data-invalid={fieldInvalid ? '' : undefined}
					class={cn(
						'flex h-9 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 text-sm text-foreground transition-all focus-within:ring-2',
						'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
						fieldInvalid
							? 'border-pop-coral focus-within:border-pop-coral focus-within:ring-pop-coral/25'
							: 'border-border focus-within:border-primary focus-within:ring-primary/25',
						'[[data-invalid]_&]:border-pop-coral [[data-invalid]_&]:focus-within:border-pop-coral [[data-invalid]_&]:focus-within:ring-pop-coral/25'
					)}
				>
					<div class="flex min-w-0 flex-1 items-center font-mono text-sm tabular-nums">
						{#each segments as { part, value: segmentValue }, i (`${part}-${i}`)}
							{#if part === 'literal'}
								<DatePicker.Segment
									{part}
									class="px-0.5 text-muted-foreground select-none data-[segment=literal]:text-muted-foreground"
								>
									{segmentValue}
								</DatePicker.Segment>
							{:else}
								<DatePicker.Segment
									{part}
									class={cn(
										'rounded px-1 py-0.5 leading-none transition-colors outline-none',
										'focus:bg-primary focus:text-primary-foreground',
										'aria-[valuetext=Empty]:text-muted-foreground/70 focus:aria-[valuetext=Empty]:text-primary-foreground',
										'data-[disabled]:pointer-events-none data-[readonly]:cursor-default'
									)}
								>
									{segmentValue}
								</DatePicker.Segment>
							{/if}
						{/each}
					</div>

					<div class="-mr-1.5 flex shrink-0 items-center gap-0.5">
						{#if clearable && value !== undefined && !disabled && !readonly}
							<button
								type="button"
								aria-label="Clear date"
								onclick={clearValue}
								class={cn(
									'inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150',
									'hover:bg-surface-subtle hover:text-foreground active:scale-[0.95]',
									'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none'
								)}
							>
								<X class="h-3.5 w-3.5" />
							</button>
						{/if}

						<DatePicker.Trigger
							{disabled}
							aria-label="Open calendar"
							class={cn(
								'inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150',
								'hover:bg-surface-subtle hover:text-foreground active:scale-[0.95]',
								'data-[state=open]:bg-surface-subtle data-[state=open]:text-foreground',
								'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
								'disabled:pointer-events-none disabled:active:scale-100'
							)}
						>
							<CalendarIcon class="h-4 w-4" />
						</DatePicker.Trigger>
					</div>
				</div>
			{/snippet}
		</DatePicker.Input>

		<DatePicker.Portal>
			<DatePicker.Content forceMount side="bottom" align="end" sideOffset={10}>
				{#snippet child({ wrapperProps, props, open: isOpen })}
					{#if isOpen}
						<div {...wrapperProps}>
							<div
								{...props}
								transition:fly={{ y: -4, duration: 150 }}
								class="z-50 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface p-4 text-foreground shadow-lg focus:outline-none"
							>
								<DatePicker.Calendar class="space-y-3">
									{#snippet children({ months, weekdays })}
										<DatePicker.Header class="flex items-center justify-between gap-2">
											<DatePicker.PrevButton
												aria-label="Previous month"
												class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-all duration-150 hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-35 disabled:active:scale-100"
											>
												<ChevronLeft class="h-4 w-4" />
											</DatePicker.PrevButton>
											<div class="flex items-center gap-1.5">
												<DatePicker.MonthSelect
													monthFormat="short"
													class="h-7 cursor-pointer rounded-md border border-border bg-surface px-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
												/>
												<DatePicker.YearSelect
													yearFormat="numeric"
													class="h-7 cursor-pointer rounded-md border border-border bg-surface px-1.5 font-mono text-xs font-semibold tabular-nums text-foreground transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
												/>
											</div>
											<DatePicker.NextButton
												aria-label="Next month"
												class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-all duration-150 hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-35 disabled:active:scale-100"
											>
												<ChevronRight class="h-4 w-4" />
											</DatePicker.NextButton>
										</DatePicker.Header>

										{#each months as month (month.value.toString())}
											<DatePicker.Grid class="w-full border-collapse select-none">
												<DatePicker.GridHead>
													<DatePicker.GridRow>
														{#each weekdays as weekday, i (`${weekday}-${i}`)}
															<DatePicker.HeadCell
																scope="col"
																class="w-9 pb-2 text-center text-[11px] font-medium text-muted-foreground"
															>
																{weekday}
															</DatePicker.HeadCell>
														{/each}
													</DatePicker.GridRow>
												</DatePicker.GridHead>
												<DatePicker.GridBody>
													{#each month.weeks as weekDates, weekIndex (weekDates[0]?.toString() ?? weekIndex)}
														<DatePicker.GridRow>
															{#each weekDates as date (date.toString())}
																<DatePicker.Cell
																	{date}
																	month={month.value}
																	class="p-0.5 text-center"
																>
																	<DatePicker.Day
																		class={cn(
																			'relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg font-mono text-xs tabular-nums text-foreground transition-all duration-150 select-none',
																			'hover:bg-surface-subtle active:scale-[0.95]',
																			'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
																			'data-[today]:border data-[today]:border-primary/40 data-[today]:font-semibold data-[today]:after:absolute data-[today]:after:bottom-0.5 data-[today]:after:left-1/2 data-[today]:after:h-1 data-[today]:after:w-1 data-[today]:after:-translate-x-1/2 data-[today]:after:rounded-full data-[today]:after:bg-primary',
																			'data-[selected]:border-transparent data-[selected]:bg-primary data-[selected]:font-medium data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary data-[selected]:after:bg-primary-foreground',
																			'data-[outside-month]:text-muted-foreground/40',
																			'data-[disabled]:pointer-events-none [&[data-disabled]:not([data-outside-month])]:opacity-35',
																			'data-[unavailable]:cursor-not-allowed data-[unavailable]:text-pop-coral/70 data-[unavailable]:line-through data-[unavailable]:hover:bg-transparent data-[unavailable]:active:scale-100'
																		)}
																	/>
																</DatePicker.Cell>
															{/each}
														</DatePicker.GridRow>
													{/each}
												</DatePicker.GridBody>
											</DatePicker.Grid>
										{/each}

										<div class="flex items-center justify-between border-t border-border pt-2.5">
											<button
												type="button"
												disabled={isTodayDisabled}
												onclick={selectToday}
												class="inline-flex h-7 cursor-pointer items-center rounded-md px-2 text-xs font-medium text-primary transition-all duration-150 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
											>
												Today
											</button>
											{#if clearable && value !== undefined && !disabled && !readonly}
												<button
													type="button"
													onclick={clearValue}
													class="inline-flex h-7 cursor-pointer items-center rounded-md px-2 text-xs font-medium text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98]"
												>
													Clear
												</button>
											{/if}
										</div>
									{/snippet}
								</DatePicker.Calendar>
							</div>
						</div>
					{/if}
				{/snippet}
			</DatePicker.Content>
		</DatePicker.Portal>
	</DatePicker.Root>

	{#if error}
		<p id={`${pickerId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${pickerId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
