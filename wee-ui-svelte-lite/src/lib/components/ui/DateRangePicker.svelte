<script lang="ts">
	import { type DateValue, getLocalTimeZone, today } from '@internationalized/date';
	import { type DateRange, DateRangePicker, Popover } from 'bits-ui';
	import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import { cn } from '#lib/utils/cn.js';

	export type DateRangePreset = {
		label: string;
		value: DateRange;
	};

	type Props = {
		value?: DateRange | undefined;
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
		presets?: boolean | DateRangePreset[];
		numberOfMonths?: number;
		pagedNavigation?: boolean;
		closeOnRangeSelect?: boolean;
		id?: string;
		name?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean;
		onValueChange?: (value: DateRange | undefined) => void;
		class?: string;
	};

	let {
		value = $bindable<DateRange | undefined>(undefined),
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
		presets = true,
		numberOfMonths,
		pagedNavigation = false,
		closeOnRangeSelect = true,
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

	let isDesktop = $state(true);

	$effect(() => {
		if (typeof window === 'undefined') return;
		const mq = window.matchMedia('(min-width: 768px)');
		isDesktop = mq.matches;
		const onChange = (e: MediaQueryListEvent) => {
			isDesktop = e.matches;
		};
		mq.addEventListener('change', onChange);
		return () => mq.removeEventListener('change', onChange);
	});

	const effectiveMonths = $derived(numberOfMonths ?? (isDesktop ? 2 : 1));
	const hasValue = $derived(Boolean(value?.start || value?.end));

	const defaultPresets = $derived.by<DateRangePreset[]>(() => {
		const t = today(getLocalTimeZone());
		const monthStart = t.set({ day: 1 });
		const monthEnd = monthStart.add({ months: 1, days: -1 });
		return [
			{ label: 'Today', value: { start: t, end: t } },
			{ label: 'Last 7 days', value: { start: t.subtract({ days: 6 }), end: t } },
			{ label: 'Last 30 days', value: { start: t.subtract({ days: 29 }), end: t } },
			{ label: 'This month', value: { start: monthStart, end: monthEnd } }
		];
	});

	const activePresets = $derived<DateRangePreset[]>(
		Array.isArray(presets) ? presets : presets ? defaultPresets : []
	);

	function isPresetActive(preset: DateRangePreset): boolean {
		if (!value?.start || !value?.end || !preset.value.start || !preset.value.end) return false;
		return (
			value.start.compare(preset.value.start) === 0 && value.end.compare(preset.value.end) === 0
		);
	}

	function isPresetDisabled(preset: DateRangePreset): boolean {
		if (disabled || readonly) return true;
		const { start, end } = preset.value;
		if (
			minValue &&
			((start && start.compare(minValue) < 0) || (end && end.compare(minValue) < 0))
		) {
			return true;
		}
		if (
			maxValue &&
			((start && start.compare(maxValue) > 0) || (end && end.compare(maxValue) > 0))
		) {
			return true;
		}
		return false;
	}

	function selectPreset(preset: DateRangePreset) {
		if (isPresetDisabled(preset)) return;
		value = preset.value;
		if (preset.value.start) {
			placeholder = preset.value.start;
		}
		onValueChange?.(preset.value);
		if (closeOnRangeSelect) {
			open = false;
		}
	}

	function clearValue() {
		if (disabled || readonly) return;
		value = { start: undefined, end: undefined };
		onValueChange?.(undefined);
	}

	function formatMonthHeading(monthValue: DateValue): string {
		return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(
			monthValue.toDate(getLocalTimeZone())
		);
	}
</script>

<div class={cn('space-y-1.5', className)}>
	<DateRangePicker.Root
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
		numberOfMonths={effectiveMonths}
		{pagedNavigation}
		{closeOnRangeSelect}
		calendarLabel={label || 'Date range'}
		errorMessageId={error ? `${pickerId}-error` : undefined}
		{onValueChange}
	>
		{#if label}
			<DateRangePicker.Label
				class={cn(
					'block w-fit text-xs font-medium text-foreground select-none',
					'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50'
				)}
			>
				{label}
			</DateRangePicker.Label>
		{/if}

		<div
			id={pickerId}
			role="group"
			aria-label={ariaLabel}
			aria-describedby={describedBy}
			data-invalid={isInvalid ? '' : undefined}
			data-disabled={disabled ? '' : undefined}
			class={cn(
				'flex min-h-9 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 py-1 text-sm text-foreground transition-all focus-within:ring-2',
				'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
				isInvalid
					? 'border-pop-coral focus-within:border-pop-coral focus-within:ring-pop-coral/25'
					: 'border-border focus-within:border-primary focus-within:ring-primary/25',
				'[[data-invalid]_&]:border-pop-coral [[data-invalid]_&]:focus-within:border-pop-coral [[data-invalid]_&]:focus-within:ring-pop-coral/25'
			)}
		>
			<div class="flex min-w-0 flex-1 flex-wrap items-center gap-1 font-mono text-sm tabular-nums">
				<DateRangePicker.Input type="start" name={name ? `${name}-start` : ''}>
					{#snippet child({ props, segments })}
						<div {...props} class="flex items-center">
							{#each segments as { part, value: segmentValue }, i (`start-${part}-${i}`)}
								{#if part === 'literal'}
									<DateRangePicker.Segment
										{part}
										class="px-0.5 text-muted-foreground select-none data-[segment=literal]:text-muted-foreground"
									>
										{segmentValue}
									</DateRangePicker.Segment>
								{:else}
									<DateRangePicker.Segment
										{part}
										class={cn(
											'rounded px-1 py-0.5 leading-none transition-colors outline-none',
											'focus:bg-primary focus:text-primary-foreground',
											'aria-[valuetext=Empty]:text-muted-foreground/70 focus:aria-[valuetext=Empty]:text-primary-foreground',
											'data-[disabled]:pointer-events-none data-[readonly]:cursor-default'
										)}
									>
										{segmentValue}
									</DateRangePicker.Segment>
								{/if}
							{/each}
						</div>
					{/snippet}
				</DateRangePicker.Input>

				<span aria-hidden="true" class="px-1 text-muted-foreground select-none">–</span>

				<DateRangePicker.Input type="end" name={name ? `${name}-end` : ''}>
					{#snippet child({ props, segments })}
						<div {...props} class="flex items-center">
							{#each segments as { part, value: segmentValue }, i (`end-${part}-${i}`)}
								{#if part === 'literal'}
									<DateRangePicker.Segment
										{part}
										class="px-0.5 text-muted-foreground select-none data-[segment=literal]:text-muted-foreground"
									>
										{segmentValue}
									</DateRangePicker.Segment>
								{:else}
									<DateRangePicker.Segment
										{part}
										class={cn(
											'rounded px-1 py-0.5 leading-none transition-colors outline-none',
											'focus:bg-primary focus:text-primary-foreground',
											'aria-[valuetext=Empty]:text-muted-foreground/70 focus:aria-[valuetext=Empty]:text-primary-foreground',
											'data-[disabled]:pointer-events-none data-[readonly]:cursor-default'
										)}
									>
										{segmentValue}
									</DateRangePicker.Segment>
								{/if}
							{/each}
						</div>
					{/snippet}
				</DateRangePicker.Input>
			</div>

			<div class="-mr-1.5 flex shrink-0 items-center gap-0.5">
				{#if clearable && hasValue && !disabled && !readonly}
					<button
						type="button"
						aria-label="Clear date range"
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

				<DateRangePicker.Trigger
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
				</DateRangePicker.Trigger>
			</div>
		</div>

		<Popover.Portal>
			<DateRangePicker.Content forceMount side="bottom" align="end" sideOffset={10}>
				{#snippet child({ wrapperProps, props, open: isOpen })}
					{#if isOpen}
						<div {...wrapperProps}>
							<div
								{...props}
								transition:fly={{ y: -4, duration: 150 }}
								class="z-50 max-w-[calc(100vw-2rem)] rounded-xl border border-border bg-surface p-4 text-foreground shadow-lg focus:outline-none"
							>
								<div class="flex flex-col gap-4 sm:flex-row">
									{#if activePresets.length > 0}
										<div
											class="flex flex-wrap gap-1 border-b border-border pb-3 sm:w-36 sm:flex-col sm:border-r sm:border-b-0 sm:pr-3 sm:pb-0"
										>
											<span
												class="hidden px-2 pb-1 text-[11px] font-medium tracking-wide text-muted-foreground uppercase sm:block"
											>
												Presets
											</span>
											{#each activePresets as preset (preset.label)}
												{@const active = isPresetActive(preset)}
												<button
													type="button"
													disabled={isPresetDisabled(preset)}
													onclick={() => selectPreset(preset)}
													class={cn(
														'inline-flex h-7 cursor-pointer items-center rounded-md px-2 text-left text-xs font-medium transition-all duration-150 active:scale-[0.98]',
														'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
														'disabled:pointer-events-none disabled:opacity-40',
														active
															? 'bg-primary text-primary-foreground'
															: 'text-foreground hover:bg-surface-subtle'
													)}
												>
													{preset.label}
												</button>
											{/each}
										</div>
									{/if}

									<DateRangePicker.Calendar class="space-y-3">
										{#snippet children({ months, weekdays })}
											<DateRangePicker.Header class="flex items-center justify-between gap-2">
												<DateRangePicker.PrevButton
													aria-label="Previous month"
													class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-all duration-150 hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-35 disabled:active:scale-100"
												>
													<ChevronLeft class="h-4 w-4" />
												</DateRangePicker.PrevButton>
												<div class="flex items-center gap-1.5">
													<DateRangePicker.MonthSelect
														monthFormat="short"
														class="h-7 cursor-pointer rounded-md border border-border bg-surface px-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
													/>
													<DateRangePicker.YearSelect
														yearFormat="numeric"
														class="h-7 cursor-pointer rounded-md border border-border bg-surface px-1.5 font-mono text-xs font-semibold tabular-nums text-foreground transition-colors hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
													/>
												</div>
												<DateRangePicker.NextButton
													aria-label="Next month"
													class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-all duration-150 hover:bg-surface-subtle focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-35 disabled:active:scale-100"
												>
													<ChevronRight class="h-4 w-4" />
												</DateRangePicker.NextButton>
											</DateRangePicker.Header>

											<div
												class={cn(
													'grid gap-4',
													effectiveMonths > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
												)}
											>
												{#each months as month (month.value.toString())}
													<div class="space-y-2">
														{#if effectiveMonths > 1}
															<p class="text-center text-xs font-semibold text-muted-foreground">
																{formatMonthHeading(month.value)}
															</p>
														{/if}
														<DateRangePicker.Grid class="w-full border-collapse select-none">
															<DateRangePicker.GridHead>
																<DateRangePicker.GridRow>
																	{#each weekdays as weekday, i (`${month.value.toString()}-${weekday}-${i}`)}
																		<DateRangePicker.HeadCell
																			scope="col"
																			class="w-9 pb-2 text-center text-[11px] font-medium text-muted-foreground"
																		>
																			{weekday}
																		</DateRangePicker.HeadCell>
																	{/each}
																</DateRangePicker.GridRow>
															</DateRangePicker.GridHead>
															<DateRangePicker.GridBody>
																{#each month.weeks as weekDates, weekIndex (weekDates[0]?.toString() ?? weekIndex)}
																	<DateRangePicker.GridRow>
																		{#each weekDates as date (date.toString())}
																			<DateRangePicker.Cell
																				{date}
																				month={month.value}
																				class="p-0.5 text-center"
																			>
																				<DateRangePicker.Day
																					class={cn(
																						'relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg font-mono text-xs tabular-nums text-foreground transition-all duration-150 select-none',
																						'hover:bg-surface-subtle active:scale-[0.95]',
																						'focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none',
																						'data-[highlighted]:bg-primary/15 data-[highlighted]:text-foreground',
																						'data-[selected]:bg-primary/15 data-[selected]:text-foreground',
																						'data-[selection-start]:bg-primary data-[selection-start]:font-medium data-[selection-start]:text-primary-foreground data-[selection-start]:hover:bg-primary',
																						'data-[selection-end]:bg-primary data-[selection-end]:font-medium data-[selection-end]:text-primary-foreground data-[selection-end]:hover:bg-primary',
																						'data-[today]:border data-[today]:border-primary/40 data-[today]:font-semibold data-[today]:after:absolute data-[today]:after:bottom-0.5 data-[today]:after:left-1/2 data-[today]:after:h-1 data-[today]:after:w-1 data-[today]:after:-translate-x-1/2 data-[today]:after:rounded-full data-[today]:after:bg-primary',
																						'data-[selection-start]:after:bg-primary-foreground data-[selection-end]:after:bg-primary-foreground',
																						'data-[outside-month]:text-muted-foreground/40',
																						'data-[disabled]:pointer-events-none [&[data-disabled]:not([data-outside-month])]:opacity-35',
																						'data-[unavailable]:cursor-not-allowed data-[unavailable]:text-pop-coral/70 data-[unavailable]:line-through data-[unavailable]:hover:bg-transparent data-[unavailable]:active:scale-100'
																					)}
																				/>
																			</DateRangePicker.Cell>
																		{/each}
																	</DateRangePicker.GridRow>
																{/each}
															</DateRangePicker.GridBody>
														</DateRangePicker.Grid>
													</div>
												{/each}
											</div>
										{/snippet}
									</DateRangePicker.Calendar>
								</div>
							</div>
						</div>
					{/if}
				{/snippet}
			</DateRangePicker.Content>
		</Popover.Portal>
	</DateRangePicker.Root>

	{#if error}
		<p id={`${pickerId}-error`} class="text-xs text-pop-coral">{error}</p>
	{:else if hint}
		<p id={`${pickerId}-hint`} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>
