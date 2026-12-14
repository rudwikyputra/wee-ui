<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { AlertCircle, AlertTriangle, CheckCircle2, Info, LoaderCircle, X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.ts';
	import {
		getToasts,
		isToastHostActive,
		registerToastHost,
		toast,
		unregisterToastHost,
		type ToastPosition,
		type ToastRecord,
		type ToastVariant
	} from './toast.svelte.ts';

	type Props = {
		position?: ToastPosition;
		maxVisible?: number;
		class?: string;
	};

	let { position = 'bottom-right', maxVisible = 5, class: className = '' }: Props = $props();

	const hostId = $props.id();
	const isActiveHost = $derived(isToastHostActive(hostId));

	$effect(() => {
		registerToastHost(hostId);
		return () => {
			unregisterToastHost(hostId);
		};
	});

	const ALL_POSITIONS: ToastPosition[] = [
		'top-left',
		'top-center',
		'top-right',
		'bottom-left',
		'bottom-center',
		'bottom-right'
	];

	const positionClasses: Record<ToastPosition, string> = {
		'top-left': 'top-4 left-4 items-start flex-col-reverse',
		'top-center': 'top-4 left-1/2 -translate-x-1/2 items-center flex-col-reverse',
		'top-right': 'top-4 right-4 items-end flex-col-reverse',
		'bottom-left': 'bottom-4 left-4 items-start flex-col',
		'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 items-center flex-col',
		'bottom-right': 'bottom-4 right-4 items-end flex-col'
	};

	const variantClasses: Record<ToastVariant, string> = {
		default: 'border-border',
		success: 'border-pop-mint/35',
		error: 'border-pop-coral/40',
		warning: 'border-pop-amber/40',
		info: 'border-pop-sky/35',
		loading: 'border-primary/35'
	};

	const groupedToasts = $derived.by(() => {
		const byPosition: Partial<Record<ToastPosition, ToastRecord[]>> = {};
		for (const item of getToasts()) {
			const target = item.position ?? position;
			const existing = byPosition[target];
			if (existing) {
				existing.push(item);
			} else {
				byPosition[target] = [item];
			}
		}

		const limit = Math.max(0, maxVisible);
		const groups: Array<{ pos: ToastPosition; items: ToastRecord[] }> = [];
		for (const pos of ALL_POSITIONS) {
			const list = byPosition[pos];
			if (list && list.length > 0 && limit > 0) {
				groups.push({ pos, items: list.slice(-limit) });
			}
		}
		return groups;
	});

	function prefersReducedMotion(): boolean {
		return (
			typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
		);
	}

	function getFlyY(pos: ToastPosition): number {
		if (prefersReducedMotion()) return 0;
		return pos.startsWith('top') ? -12 : 12;
	}

	function getMotionDuration(ms: number): number {
		return prefersReducedMotion() ? 0 : ms;
	}

	function isAssertive(variant: ToastVariant): boolean {
		return variant === 'error' || variant === 'warning';
	}
</script>

{#if isActiveHost}
	{#each groupedToasts as group (group.pos)}
		<div
			data-position={group.pos}
			class={cn(
				'pointer-events-none fixed z-[60] flex w-[calc(100vw-2rem)] max-w-sm gap-2.5',
				positionClasses[group.pos],
				className
			)}
		>
			{#each group.items as item (item.id)}
				{@const assertive = isAssertive(item.variant)}
				<div
					role={assertive ? 'alert' : 'status'}
					aria-live={assertive ? 'assertive' : 'polite'}
					aria-atomic="true"
					data-variant={item.variant}
					data-position={group.pos}
					in:fly={{ y: getFlyY(group.pos), duration: getMotionDuration(180) }}
					out:fade={{ duration: getMotionDuration(140) }}
					onmouseenter={() => toast.pause(item.id)}
					onmouseleave={(e) => {
						if (!e.currentTarget.contains(document.activeElement)) {
							toast.resume(item.id);
						}
					}}
					onfocusin={() => toast.pause(item.id)}
					onfocusout={(e) => {
						const next = e.relatedTarget as Node | null;
						if ((!next || !e.currentTarget.contains(next)) && !e.currentTarget.matches(':hover')) {
							toast.resume(item.id);
						}
					}}
					onkeydown={(e) => {
						if (e.key === 'Escape') {
							e.stopPropagation();
							toast.dismiss(item.id);
						}
					}}
					class={cn(
						'pointer-events-auto relative flex w-full items-start gap-3 rounded-xl border bg-surface p-3.5 text-foreground shadow-lg transition-colors duration-150 motion-reduce:transition-none',
						variantClasses[item.variant]
					)}
				>
					{#if item.variant !== 'default'}
						<span class="mt-0.5 shrink-0" aria-hidden="true">
							{#if item.variant === 'success'}
								<CheckCircle2 class="h-4 w-4 text-pop-mint" />
							{:else if item.variant === 'error'}
								<AlertCircle class="h-4 w-4 text-pop-coral" />
							{:else if item.variant === 'warning'}
								<AlertTriangle class="h-4 w-4 text-pop-amber" />
							{:else if item.variant === 'info'}
								<Info class="h-4 w-4 text-pop-sky" />
							{:else if item.variant === 'loading'}
								<LoaderCircle
									class="h-4 w-4 animate-spin text-primary motion-reduce:animate-none"
								/>
							{/if}
						</span>
					{/if}

					<div class="min-w-0 flex-1">
						<p class="text-sm leading-5 font-medium text-foreground">{item.title}</p>
						{#if item.description}
							<p class="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
						{/if}
						{#if item.action}
							<div class="mt-2.5">
								<button
									type="button"
									onclick={() => {
										item.action?.onClick();
										toast.dismiss(item.id);
									}}
									class="inline-flex h-7 cursor-pointer items-center justify-center rounded-md border border-border bg-surface-subtle px-2.5 text-xs font-medium text-foreground transition-all duration-150 select-none hover:border-primary/40 hover:bg-surface focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
								>
									{item.action.label}
								</button>
							</div>
						{/if}
					</div>

					{#if item.dismissible}
						<button
							type="button"
							onclick={() => toast.dismiss(item.id)}
							class="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
							aria-label="Dismiss notification"
						>
							<X class="h-3.5 w-3.5" />
						</button>
					{/if}
				</div>
			{/each}
		</div>
	{/each}
{/if}
