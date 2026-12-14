<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type MenuIcon =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type DropdownMenuAlign = 'start' | 'center' | 'end';
	export type DropdownMenuSide = 'top' | 'right' | 'bottom' | 'left';
	/** Props to spread on the element that opens the dropdown menu. */
	export type DropdownMenuTriggerProps = Record<string, unknown>;

	export type DropdownMenuRadioOption = {
		value: string;
		label: string;
		disabled?: boolean;
	};

	export type DropdownMenuEntry =
		| {
				type?: 'item';
				id?: string;
				label: string;
				icon?: MenuIcon;
				iconClass?: string;
				shortcut?: string | string[];
				badge?: string;
				destructive?: boolean;
				disabled?: boolean;
				onSelect?: () => void;
		  }
		| {
				type: 'checkbox';
				id?: string;
				label: string;
				checked?: boolean;
				icon?: MenuIcon;
				shortcut?: string | string[];
				disabled?: boolean;
				onCheckedChange?: (checked: boolean) => void;
		  }
		| {
				type: 'radio-group';
				id?: string;
				label?: string;
				value: string;
				items: DropdownMenuRadioOption[];
				onValueChange?: (value: string) => void;
		  }
		| {
				type: 'group';
				id?: string;
				heading: string;
				items: DropdownMenuEntry[];
		  }
		| {
				type: 'sub';
				id?: string;
				label: string;
				icon?: MenuIcon;
				disabled?: boolean;
				items: DropdownMenuEntry[];
		  }
		| {
				type: 'separator';
				id?: string;
		  };
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { DropdownMenu } from 'bits-ui';
	import { Check, ChevronRight } from 'lucide-svelte';
	import { fly } from 'svelte/transition';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		open?: boolean;
		items?: DropdownMenuEntry[];
		side?: DropdownMenuSide;
		align?: DropdownMenuAlign;
		sideOffset?: number;
		/** Optional header rendered above menu items with a separator underneath. */
		header?: Snippet;
		/** Render the element that opens the menu and spread `props` on it. */
		trigger: Snippet<[{ props: DropdownMenuTriggerProps }]>;
		/** Custom menu body used when `items` is omitted. */
		children?: Snippet;
		class?: string;
	};

	let {
		open = $bindable(false),
		items,
		side = 'bottom',
		align = 'start',
		sideOffset = 8,
		header,
		trigger,
		children,
		class: className = ''
	}: Props = $props();

	const offsets: Record<DropdownMenuSide, { x: number; y: number }> = {
		top: { x: 0, y: 4 },
		right: { x: -4, y: 0 },
		bottom: { x: 0, y: -4 },
		left: { x: 4, y: 0 }
	};

	const contentClasses =
		'z-50 min-w-[200px] rounded-xl border border-border bg-surface p-1.5 text-foreground shadow-lg outline-none';

	const itemBaseClasses =
		'flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50';

	function toShortcutKeys(shortcut?: string | string[]): string[] {
		if (!shortcut) return [];
		return Array.isArray(shortcut) ? shortcut.filter(Boolean) : [shortcut];
	}
</script>

{#snippet shortcutChips(shortcut?: string | string[])}
	{@const keys = toShortcutKeys(shortcut)}
	{#if keys.length > 0}
		<span class="ml-auto flex shrink-0 items-center gap-0.5">
			{#each keys as key, k (`${k}-${key}`)}
				<Kbd size="sm">{key}</Kbd>
			{/each}
		</span>
	{/if}
{/snippet}

{#snippet renderEntries(entries: DropdownMenuEntry[])}
	{#each entries as entry, i (entry.id ? `id:${entry.id}` : `idx:${i}`)}
		{#if entry.type === 'separator'}
			<DropdownMenu.Separator class="my-1 h-px bg-border" />
		{:else if entry.type === 'group'}
			<DropdownMenu.Group>
				<DropdownMenu.GroupHeading
					class="px-2.5 py-1.5 text-xs font-medium text-muted-foreground select-none"
				>
					{entry.heading}
				</DropdownMenu.GroupHeading>
				{@render renderEntries(entry.items)}
			</DropdownMenu.Group>
		{:else if entry.type === 'checkbox'}
			<DropdownMenu.CheckboxItem
				checked={entry.checked ?? false}
				disabled={entry.disabled}
				onCheckedChange={entry.onCheckedChange}
				class={cn(itemBaseClasses, 'text-foreground data-highlighted:bg-surface-subtle')}
			>
				{#snippet children({ checked })}
					<span class="flex h-4 w-4 shrink-0 items-center justify-center">
						{#if checked}
							<Check class="h-3.5 w-3.5 text-primary" />
						{/if}
					</span>
					{#if entry.icon}
						{@const Icon = entry.icon}
						<Icon class="h-4 w-4 shrink-0 text-muted-foreground" />
					{/if}
					<span class="min-w-0 flex-1 truncate">{entry.label}</span>
					{@render shortcutChips(entry.shortcut)}
				{/snippet}
			</DropdownMenu.CheckboxItem>
		{:else if entry.type === 'radio-group'}
			<DropdownMenu.RadioGroup value={entry.value} onValueChange={entry.onValueChange}>
				{#if entry.label}
					<DropdownMenu.GroupHeading
						class="px-2.5 py-1.5 text-xs font-medium text-muted-foreground select-none"
					>
						{entry.label}
					</DropdownMenu.GroupHeading>
				{/if}
				{#each entry.items as option (option.value)}
					<DropdownMenu.RadioItem
						value={option.value}
						disabled={option.disabled}
						class={cn(itemBaseClasses, 'text-foreground data-highlighted:bg-surface-subtle')}
					>
						{#snippet children({ checked })}
							<span class="flex h-4 w-4 shrink-0 items-center justify-center">
								{#if checked}
									<span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
								{/if}
							</span>
							<span class="min-w-0 flex-1 truncate">{option.label}</span>
						{/snippet}
					</DropdownMenu.RadioItem>
				{/each}
			</DropdownMenu.RadioGroup>
		{:else if entry.type === 'sub'}
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger
					disabled={entry.disabled}
					class={cn(
						itemBaseClasses,
						'text-foreground data-highlighted:bg-surface-subtle data-[state=open]:bg-surface-subtle'
					)}
				>
					{#if entry.icon}
						{@const Icon = entry.icon}
						<Icon class="h-4 w-4 shrink-0 text-muted-foreground" />
					{/if}
					<span class="min-w-0 flex-1 truncate">{entry.label}</span>
					<ChevronRight class="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
				</DropdownMenu.SubTrigger>
				<DropdownMenu.Portal>
					<DropdownMenu.SubContent forceMount align="start" sideOffset={6} alignOffset={-6}>
						{#snippet child({ wrapperProps, props, open: isSubOpen })}
							{#if isSubOpen}
								<div {...wrapperProps}>
									<div
										{...props}
										transition:fly={{ ...offsets.right, duration: 150 }}
										class={contentClasses}
									>
										{@render renderEntries(entry.items)}
									</div>
								</div>
							{/if}
						{/snippet}
					</DropdownMenu.SubContent>
				</DropdownMenu.Portal>
			</DropdownMenu.Sub>
		{:else}
			<DropdownMenu.Item
				disabled={entry.disabled}
				onSelect={() => entry.onSelect?.()}
				class={cn(
					itemBaseClasses,
					entry.destructive
						? 'font-medium text-pop-coral data-highlighted:bg-pop-coral/10'
						: 'text-foreground data-highlighted:bg-surface-subtle'
				)}
			>
				{#if entry.icon}
					{@const Icon = entry.icon}
					<Icon
						class={cn(
							'h-4 w-4 shrink-0',
							entry.destructive ? 'text-pop-coral' : 'text-muted-foreground',
							entry.iconClass
						)}
					/>
				{/if}
				<span class="min-w-0 flex-1 truncate">{entry.label}</span>
				{#if entry.badge}
					<Badge variant="violet" class="shrink-0 px-1.5 py-0 text-[10px] leading-4">
						{entry.badge}
					</Badge>
				{/if}
				{@render shortcutChips(entry.shortcut)}
			</DropdownMenu.Item>
		{/if}
	{/each}
{/snippet}

<DropdownMenu.Root bind:open>
	<DropdownMenu.Trigger>
		{#snippet child({ props })}
			{@render trigger({ props })}
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Portal>
		<DropdownMenu.Content forceMount {side} {align} {sideOffset}>
			{#snippet child({ wrapperProps, props, open: isOpen })}
				{#if isOpen}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:fly={{ ...offsets[side], duration: 150 }}
							class={cn(contentClasses, className)}
						>
							{#if header}
								{@render header()}
								{#if (items && items.length > 0) || children}
									<DropdownMenu.Separator class="my-1 h-px bg-border" />
								{/if}
							{/if}
							{#if items && items.length > 0}
								{@render renderEntries(items)}
							{:else}
								{@render children?.()}
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</DropdownMenu.Content>
	</DropdownMenu.Portal>
</DropdownMenu.Root>
