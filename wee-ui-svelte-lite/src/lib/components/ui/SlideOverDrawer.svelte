<script lang="ts">
	import type { Snippet } from 'svelte';
	import { Dialog } from 'bits-ui';
	import { fade, fly } from 'svelte/transition';
	import { X } from 'lucide-svelte';
	import { cn } from '#lib/utils/cn.js';

	type DrawerSide = 'right' | 'left';
	type DrawerSize = 'sm' | 'md' | 'lg';

	type Props = {
		open?: boolean;
		title: string;
		description?: string;
		side?: DrawerSide;
		size?: DrawerSize;
		footer?: Snippet;
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		title,
		description,
		side = 'right',
		size = 'md',
		footer,
		children,
		class: className = ''
	}: Props = $props();

	const sizeClasses: Record<DrawerSize, string> = {
		sm: 'max-w-sm',
		md: 'max-w-md',
		lg: 'max-w-xl'
	};
</script>

<Dialog.Root bind:open>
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
						transition:fly={{ x: side === 'right' ? 420 : -420, duration: 220 }}
						class={cn(
							'fixed inset-y-0 z-50 flex w-full flex-col bg-surface text-foreground shadow-2xl focus:outline-none',
							side === 'right' ? 'right-0 border-l border-border' : 'left-0 border-r border-border',
							sizeClasses[size],
							className
						)}
					>
						<div class="flex items-start justify-between gap-4 border-b border-border px-6 py-4">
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
								aria-label="Close drawer"
							>
								<X class="h-4 w-4" />
							</Dialog.Close>
						</div>

						<div class="flex-1 overflow-y-auto p-6">
							{@render children?.()}
						</div>

						{#if footer}
							<div class="border-t border-border bg-surface-subtle/40 px-6 py-4">
								{@render footer()}
							</div>
						{/if}
					</div>
				{/if}
			{/snippet}
		</Dialog.Content>
	</Dialog.Portal>
</Dialog.Root>
