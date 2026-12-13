<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { fade, scale } from 'svelte/transition';
	import { X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.ts';

	type DialogSize = 'sm' | 'md' | 'lg';

	type Props = {
		open?: boolean;
		title: string;
		description?: string;
		size?: DialogSize;
		hideHeader?: boolean;
		trigger?: Snippet;
		footer?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		title,
		description,
		size = 'md',
		hideHeader = false,
		trigger,
		footer,
		children,
		class: className = ''
	}: Props = $props();

	const sizeClasses: Record<DialogSize, string> = {
		sm: 'max-w-sm',
		md: 'max-w-lg',
		lg: 'max-w-2xl'
	};
</script>

<Dialog.Root bind:open>
	{#if trigger}
		<Dialog.Trigger type="button" class="inline-flex">
			{@render trigger()}
		</Dialog.Trigger>
	{/if}
	<Dialog.Portal>
		<Dialog.Overlay forceMount>
			{#snippet child({ props, open: isOpen })}
				{#if isOpen}
					<div
						{...props}
						transition:fade={{ duration: 150 }}
						class="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px]"
					></div>
				{/if}
			{/snippet}
		</Dialog.Overlay>
		<Dialog.Content forceMount>
			{#snippet child({ props, open: isOpen })}
				{#if isOpen}
					<div
						{...props}
						transition:scale={{ start: 0.96, duration: 180 }}
						class={cn(
							'fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-surface p-6 text-foreground shadow-xl focus:outline-none',
							sizeClasses[size],
							className
						)}
					>
						{#if hideHeader}
							<Dialog.Title class="sr-only">{title}</Dialog.Title>
							{#if description}
								<Dialog.Description class="sr-only">{description}</Dialog.Description>
							{/if}
						{:else}
							<div class="mb-4 flex items-start justify-between gap-4">
								<div class="min-w-0">
									<Dialog.Title class="text-base font-semibold tracking-tight text-foreground">
										{title}
									</Dialog.Title>
									{#if description}
										<Dialog.Description class="mt-1 text-sm text-muted-foreground">
											{description}
										</Dialog.Description>
									{/if}
								</div>
								<Dialog.Close
									type="button"
									class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground active:scale-[0.98]"
									aria-label="Close dialog"
								>
									<X class="h-4 w-4" />
								</Dialog.Close>
							</div>
						{/if}

						{@render children?.()}

						{#if footer}
							<div class="mt-6 flex items-center justify-end gap-2 border-t border-border pt-4">
								{@render footer()}
							</div>
						{/if}
					</div>
				{/if}
			{/snippet}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
