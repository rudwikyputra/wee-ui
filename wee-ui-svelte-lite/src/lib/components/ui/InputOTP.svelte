<script lang="ts">
	import { PinInput, REGEXP_ONLY_DIGITS, type PinInputCell, type PinInputRootProps } from 'bits-ui';
	import { cn } from '#lib/utils/cn.ts';

	type CellGroup = {
		id: number;
		startOffset: number;
		cells: PinInputCell[];
	};

	type Props = {
		value?: string;
		maxlength?: number;
		groups?: number[];
		pattern?: string;
		label?: string;
		hint?: string;
		error?: string | boolean;
		disabled?: boolean;
		mask?: boolean;
		name?: string;
		id?: string;
		'aria-label'?: string;
		'aria-describedby'?: string;
		'aria-invalid'?: boolean;
		autocomplete?: PinInputRootProps['autocomplete'];
		inputmode?: PinInputRootProps['inputmode'];
		pasteTransformer?: (text: string) => string;
		onComplete?: (code: string) => void;
		onValueChange?: (value: string) => void;
		class?: string;
	};

	let {
		value = $bindable(''),
		maxlength,
		groups,
		pattern = REGEXP_ONLY_DIGITS,
		label,
		hint,
		error,
		disabled = false,
		mask = false,
		name,
		id,
		'aria-label': ariaLabel,
		'aria-describedby': ariaDescribedby,
		'aria-invalid': ariaInvalid,
		autocomplete = 'one-time-code',
		inputmode,
		pasteTransformer,
		onComplete,
		onValueChange,
		class: className = ''
	}: Props = $props();

	const uid = $props.id();
	const otpId = $derived(id ?? uid);
	const rootId = $derived(`${otpId}-root`);

	const validGroups = $derived(
		(groups ?? [])
			.map((size) => Math.floor(size))
			.filter((size) => Number.isFinite(size) && size > 0)
	);
	const groupsSum = $derived(validGroups.reduce((sum, size) => sum + size, 0));
	const effectiveMaxlength = $derived(
		maxlength !== undefined && Number.isFinite(maxlength) && maxlength > 0
			? Math.floor(maxlength)
			: groupsSum > 0
				? groupsSum
				: 6
	);

	const hasError = $derived(Boolean(error) || Boolean(ariaInvalid));
	const errorMessage = $derived(typeof error === 'string' && error.length > 0 ? error : undefined);
	const messageId = $derived(errorMessage ? `${otpId}-error` : hint ? `${otpId}-hint` : undefined);
	const describedBy = $derived([ariaDescribedby, messageId].filter(Boolean).join(' ') || undefined);

	const resolvedInputmode = $derived(
		inputmode ?? (pattern === REGEXP_ONLY_DIGITS ? 'numeric' : 'text')
	);

	const resolvedPasteTransformer = $derived(
		pasteTransformer ?? ((text: string) => text.replace(/[\s-]+/g, ''))
	);

	function splitCellGroups(cells: PinInputCell[]): CellGroup[] {
		if (validGroups.length === 0) {
			return [{ id: 0, startOffset: 0, cells }];
		}

		const result: CellGroup[] = [];
		let offset = 0;

		for (let i = 0; i < validGroups.length; i++) {
			const size = validGroups[i];
			const slice = cells.slice(offset, offset + size);
			if (slice.length > 0) {
				result.push({ id: i, startOffset: offset, cells: slice });
			}
			offset += size;
			if (offset >= cells.length) break;
		}

		if (offset < cells.length) {
			result.push({ id: validGroups.length, startOffset: offset, cells: cells.slice(offset) });
		}

		return result;
	}

	function handleComplete(code: string) {
		onComplete?.(code);
	}

	function handleValueChange(next: string) {
		onValueChange?.(next);
	}
</script>

<div class={cn('space-y-1.5', className)}>
	{#if label}
		<label for={otpId} class="block text-xs font-medium text-foreground">
			{label}
		</label>
	{/if}

	<PinInput.Root
		id={rootId}
		inputId={otpId}
		bind:value
		maxlength={effectiveMaxlength}
		{pattern}
		{disabled}
		{name}
		{autocomplete}
		inputmode={resolvedInputmode}
		pasteTransformer={resolvedPasteTransformer}
		onComplete={handleComplete}
		onValueChange={handleValueChange}
		aria-label={ariaLabel}
		aria-describedby={describedBy}
		aria-invalid={hasError ? true : undefined}
		class={cn('flex w-fit items-center gap-2', disabled && '[&_input]:cursor-not-allowed')}
	>
		{#snippet children({ cells })}
			{@const cellGroups = splitCellGroups(cells)}
			{#each cellGroups as group, groupIndex (group.id)}
				{#if groupIndex > 0}
					<span class="h-0.5 w-2.5 shrink-0 rounded-full bg-border" aria-hidden="true"></span>
				{/if}
				<div class={cn('flex items-center', validGroups.length > 0 ? 'gap-1.5' : 'gap-2')}>
					{#each group.cells as cell, cellIndex (group.startOffset + cellIndex)}
						<PinInput.Cell
							{cell}
							data-invalid={hasError ? '' : undefined}
							data-disabled={disabled ? '' : undefined}
							data-filled={cell.char !== null && cell.char !== undefined ? '' : undefined}
							class={cn(
								'relative flex h-11 w-10 items-center justify-center rounded-lg border bg-surface font-mono text-base font-semibold text-foreground tabular-nums transition-all duration-150',
								hasError
									? cell.isActive
										? 'z-10 border-pop-coral ring-2 ring-pop-coral/25'
										: 'border-pop-coral'
									: cell.isActive
										? 'z-10 border-primary ring-2 ring-primary/25'
										: 'border-border',
								disabled && 'cursor-not-allowed opacity-50'
							)}
						>
							{#if cell.char !== null && cell.char !== undefined}
								{#if mask}
									<span class="h-2 w-2 rounded-full bg-foreground" aria-hidden="true"></span>
								{:else}
									{cell.char}
								{/if}
							{/if}
							{#if cell.hasFakeCaret}
								<div
									class="pointer-events-none absolute inset-0 flex items-center justify-center"
									aria-hidden="true"
								>
									<div
										class="wee-otp-caret h-4 w-px bg-foreground motion-reduce:animate-none"
									></div>
								</div>
							{/if}
						</PinInput.Cell>
					{/each}
				</div>
			{/each}
		{/snippet}
	</PinInput.Root>

	{#if errorMessage}
		<p id={messageId} role="alert" class="text-xs text-pop-coral">{errorMessage}</p>
	{:else if hint}
		<p id={messageId} class="text-xs text-muted-foreground">{hint}</p>
	{/if}
</div>

<style>
	@keyframes wee-otp-caret-blink {
		0%,
		70%,
		100% {
			opacity: 1;
		}
		20%,
		50% {
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: no-preference) {
		.wee-otp-caret {
			animation: wee-otp-caret-blink 1.2s ease-out infinite;
		}
	}
</style>
