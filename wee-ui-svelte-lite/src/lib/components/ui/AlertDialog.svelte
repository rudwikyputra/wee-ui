<script lang="ts" module>
	export type AlertDialogVariant = 'default' | 'destructive';
	/** Props to spread on the element that opens the alert dialog. */
	export type AlertDialogTriggerProps = Record<string, unknown>;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { AlertDialog } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import { LoaderCircle } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		open?: boolean;
		title: string;
		description?: string;
		variant?: AlertDialogVariant;
		confirmLabel?: string;
		cancelLabel?: string;
		loading?: boolean;
		onConfirm?: () => unknown | Promise<unknown>;
		onCancel?: () => unknown;
		icon?: Snippet;
		trigger?: Snippet<[{ props: AlertDialogTriggerProps }]>;
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		title,
		description,
		variant = 'default',
		confirmLabel = 'Confirm',
		cancelLabel = 'Cancel',
		loading = false,
		onConfirm,
		onCancel,
		icon,
		trigger,
		children,
		class: className = ''
	}: Props = $props();

	let submitting = $state(false);
	let cancelEl = $state<HTMLElement | null>(null);

	const isBusy = $derived(loading || submitting);

	const buttonBaseClasses =
		'inline-flex h-9 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium select-none cursor-pointer transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50';

	const cancelButtonClasses = cn(
		buttonBaseClasses,
		'border border-border bg-surface text-foreground hover:bg-surface-subtle focus-visible:ring-primary/30'
	);

	const confirmVariantClasses: Record<AlertDialogVariant, string> = {
		default:
			'border border-transparent bg-primary text-primary-foreground hover:brightness-110 focus-visible:ring-primary/40',
		destructive:
			'border border-transparent bg-pop-coral text-white hover:brightness-110 focus-visible:ring-pop-coral/40'
	};

	function isPromiseLike(value: unknown): value is PromiseLike<void> {
		return (
			(typeof value === 'object' || typeof value === 'function') &&
			value !== null &&
			'then' in value &&
			typeof (value as PromiseLike<void>).then === 'function'
		);
	}

	async function handleConfirm() {
		if (isBusy) return;

		if (!onConfirm) {
			open = false;
			return;
		}

		const result = onConfirm();
		if (isPromiseLike(result)) {
			submitting = true;
			try {
				await result;
				if (open && !loading) {
					open = false;
				}
			} finally {
				submitting = false;
			}
		} else if (open && !loading) {
			open = false;
		}
	}

	function handleCancelClick(event: MouseEvent) {
		if (isBusy || event.button > 0) return;
		onCancel?.();
	}

	function handleCancelKeydown(event: KeyboardEvent) {
		if (isBusy) return;
		if (event.key === 'Enter' || event.key === ' ') {
			onCancel?.();
		}
	}
</script>

<AlertDialog.Root bind:open>
	{#if trigger}
		<AlertDialog.Trigger>
			{#snippet child({ props })}
				{@render trigger({ props })}
			{/snippet}
		</AlertDialog.Trigger>
	{/if}
	<AlertDialog.Portal>
		<AlertDialog.Overlay forceMount>
			{#snippet child({ props, open: isOpen })}
				{#if isOpen}
					<div
						{...props}
						transition:fade={{ duration: 150 }}
						class="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
					></div>
				{/if}
			{/snippet}
		</AlertDialog.Overlay>
		<AlertDialog.Content
			forceMount
			onOpenAutoFocus={(e) => {
				e.preventDefault();
				cancelEl?.focus();
			}}
			onEscapeKeydown={(e) => {
				if (isBusy) {
					e.preventDefault();
					return;
				}
				onCancel?.();
			}}
		>
			{#snippet child({ props, open: isOpen })}
				{#if isOpen}
					<div
						{...props}
						transition:scale={{ start: 0.96, duration: 180 }}
						class={cn(
							'fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface p-6 text-foreground shadow-xl focus:outline-none',
							className
						)}
					>
						<div class="flex items-start gap-4">
							{#if icon}
								<div
									class={cn(
										'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border',
										variant === 'destructive'
											? 'border-pop-coral/25 bg-pop-coral/12 text-pop-coral'
											: 'border-primary/25 bg-primary/12 text-primary'
									)}
									aria-hidden="true"
								>
									{@render icon()}
								</div>
							{/if}
							<div class="min-w-0 flex-1">
								<AlertDialog.Title class="text-base font-semibold tracking-tight text-foreground">
									{title}
								</AlertDialog.Title>
								{#if description}
									<AlertDialog.Description class="mt-1 text-sm text-muted-foreground">
										{description}
									</AlertDialog.Description>
								{/if}
							</div>
						</div>

						{#if children}
							<div class="mt-4">
								{@render children()}
							</div>
						{/if}

						<div class="mt-6 flex items-center justify-end gap-2">
							<AlertDialog.Cancel
								bind:ref={cancelEl}
								type="button"
								disabled={isBusy}
								onclick={handleCancelClick}
								onkeydown={handleCancelKeydown}
								class={cancelButtonClasses}
							>
								{cancelLabel}
							</AlertDialog.Cancel>
							<AlertDialog.Action
								type="button"
								disabled={isBusy}
								aria-busy={isBusy || undefined}
								onclick={handleConfirm}
								class={cn(buttonBaseClasses, confirmVariantClasses[variant])}
							>
								{#if isBusy}
									<LoaderCircle
										class="h-4 w-4 animate-spin motion-reduce:animate-none"
										aria-hidden="true"
									/>
								{/if}
								<span>{confirmLabel}</span>
							</AlertDialog.Action>
						</div>
					</div>
				{/if}
			{/snippet}
		</AlertDialog.Content>
	</AlertDialog.Portal>
</AlertDialog.Root>
