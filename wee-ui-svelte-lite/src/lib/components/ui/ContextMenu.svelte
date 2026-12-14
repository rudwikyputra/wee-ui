<script lang="ts" module>
	import type { Component, ComponentType, SvelteComponent } from 'svelte';

	export type ContextMenuIcon =
		Component<{ class?: string }> | ComponentType<SvelteComponent<{ class?: string }>>;

	export type ContextMenuItem = {
		type?: 'item';
		id?: string;
		label: string;
		icon?: ContextMenuIcon;
		shortcut?: string | string[];
		destructive?: boolean;
		disabled?: boolean;
		onSelect?: () => void;
	};

	export type ContextMenuCheckboxItem = {
		type: 'checkbox';
		id?: string;
		label: string;
		checked?: boolean;
		icon?: ContextMenuIcon;
		shortcut?: string | string[];
		disabled?: boolean;
		onCheckedChange?: (checked: boolean) => void;
	};

	export type ContextMenuRadioItem = {
		value: string;
		label: string;
		disabled?: boolean;
	};

	export type ContextMenuRadioGroup = {
		type: 'radio-group';
		id?: string;
		label?: string;
		value: string;
		items: ContextMenuRadioItem[];
		onValueChange?: (value: string) => void;
	};

	export type ContextMenuGroup = {
		type: 'group';
		id?: string;
		heading: string;
		items: ContextMenuEntry[];
	};

	export type ContextMenuSubmenu = {
		type: 'sub';
		id?: string;
		label: string;
		icon?: ContextMenuIcon;
		disabled?: boolean;
		items: ContextMenuEntry[];
	};

	export type ContextMenuSeparator = {
		type: 'separator';
		id?: string;
	};

	export type ContextMenuEntry =
		| ContextMenuItem
		| ContextMenuCheckboxItem
		| ContextMenuRadioGroup
		| ContextMenuGroup
		| ContextMenuSubmenu
		| ContextMenuSeparator;
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ContextMenu } from 'bits-ui';
	import { scale } from 'svelte/transition';
	import { Check, ChevronRight } from 'lucide-svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		open?: boolean;
		items?: ContextMenuEntry[];
		disabled?: boolean;
		children?: Snippet;
		menu?: Snippet;
		class?: string;
		triggerClass?: string;
	};

	let {
		open = $bindable(false),
		items,
		disabled = false,
		children,
		menu,
		class: className = '',
		triggerClass = ''
	}: Props = $props();

	const surfaceClass =
		'z-50 min-w-[200px] rounded-xl border border-border bg-surface p-1.5 text-foreground shadow-lg outline-none';
	const itemBaseClass =
		'flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50';
	const defaultItemClass = 'text-foreground data-highlighted:bg-surface-subtle';
	const destructiveItemClass = 'text-pop-coral data-highlighted:bg-pop-coral/10';
	const groupHeadingClass = 'px-2.5 py-1.5 text-xs font-medium text-muted-foreground select-none';
</script>

{#snippet renderShortcut(shortcut: string | string[])}
	{@const keys = Array.isArray(shortcut) ? shortcut : [shortcut]}
	{#if keys.length > 0}
		<span class="ml-auto flex shrink-0 items-center gap-0.5 pl-4">
			{#each keys as key, index (`${index}-${key}`)}
				<Kbd size="sm">{key}</Kbd>
			{/each}
		</span>
	{/if}
{/snippet}

{#snippet renderEntries(entries: ContextMenuEntry[])}
	{#each entries as entry, index (entry.id ? `id:${entry.id}` : `idx:${index}`)}
		{#if entry.type === 'separator'}
			<ContextMenu.Separator class="my-1 h-px bg-border" />
		{:else if entry.type === 'group'}
			<ContextMenu.Group>
				<ContextMenu.GroupHeading class={groupHeadingClass}>
					{entry.heading}
				</ContextMenu.GroupHeading>
				{@render renderEntries(entry.items)}
			</ContextMenu.Group>
		{:else if entry.type === 'sub'}
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger
					textValue={entry.label}
					disabled={entry.disabled}
					class={cn(itemBaseClass, defaultItemClass, 'data-[state=open]:bg-surface-subtle')}
				>
					{#if entry.icon}
						{@const Icon = entry.icon}
						<Icon class="h-4 w-4 shrink-0 text-muted-foreground" />
					{/if}
					<span class="flex-1 truncate">{entry.label}</span>
					<ChevronRight class="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
				</ContextMenu.SubTrigger>
				<ContextMenu.Portal>
					<ContextMenu.SubContent forceMount align="start" sideOffset={6} alignOffset={-6}>
						{#snippet child({ wrapperProps, props, open: isOpen })}
							{#if isOpen}
								<div {...wrapperProps}>
									<div
										{...props}
										transition:scale={{ start: 0.96, duration: 140 }}
										class={surfaceClass}
									>
										{@render renderEntries(entry.items)}
									</div>
								</div>
							{/if}
						{/snippet}
					</ContextMenu.SubContent>
				</ContextMenu.Portal>
			</ContextMenu.Sub>
		{:else if entry.type === 'checkbox'}
			<ContextMenu.CheckboxItem
				checked={entry.checked ?? false}
				disabled={entry.disabled}
				textValue={entry.label}
				onCheckedChange={(value) => entry.onCheckedChange?.(value)}
				class={cn(itemBaseClass, defaultItemClass)}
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
					<span class="flex-1 truncate">{entry.label}</span>
					{#if entry.shortcut}
						{@render renderShortcut(entry.shortcut)}
					{/if}
				{/snippet}
			</ContextMenu.CheckboxItem>
		{:else if entry.type === 'radio-group'}
			<ContextMenu.RadioGroup
				value={entry.value}
				onValueChange={(value) => entry.onValueChange?.(value)}
			>
				{#if entry.label}
					<ContextMenu.GroupHeading class={groupHeadingClass}>
						{entry.label}
					</ContextMenu.GroupHeading>
				{/if}
				{#each entry.items as option (option.value)}
					<ContextMenu.RadioItem
						value={option.value}
						disabled={option.disabled}
						textValue={option.label}
						class={cn(itemBaseClass, defaultItemClass)}
					>
						{#snippet children({ checked })}
							<span class="flex h-4 w-4 shrink-0 items-center justify-center">
								{#if checked}
									<span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true"></span>
								{/if}
							</span>
							<span class="flex-1 truncate">{option.label}</span>
						{/snippet}
					</ContextMenu.RadioItem>
				{/each}
			</ContextMenu.RadioGroup>
		{:else}
			<ContextMenu.Item
				textValue={entry.label}
				disabled={entry.disabled}
				onSelect={() => entry.onSelect?.()}
				class={cn(itemBaseClass, entry.destructive ? destructiveItemClass : defaultItemClass)}
			>
				{#if entry.icon}
					{@const Icon = entry.icon}
					<Icon
						class={cn(
							'h-4 w-4 shrink-0',
							entry.destructive ? 'text-pop-coral' : 'text-muted-foreground'
						)}
					/>
				{/if}
				<span class="flex-1 truncate">{entry.label}</span>
				{#if entry.shortcut}
					{@render renderShortcut(entry.shortcut)}
				{/if}
			</ContextMenu.Item>
		{/if}
	{/each}
{/snippet}

<ContextMenu.Root bind:open>
	<ContextMenu.Trigger {disabled} class={cn(triggerClass)}>
		{@render children?.()}
	</ContextMenu.Trigger>
	<ContextMenu.Portal>
		<ContextMenu.Content forceMount>
			{#snippet child({ wrapperProps, props, open: isOpen })}
				{#if isOpen}
					<div {...wrapperProps}>
						<div
							{...props}
							transition:scale={{ start: 0.96, duration: 140 }}
							class={cn(surfaceClass, className)}
						>
							{#if items?.length}
								{@render renderEntries(items)}
							{:else if menu}
								{@render menu()}
							{/if}
						</div>
					</div>
				{/if}
			{/snippet}
		</ContextMenu.Content>
	</ContextMenu.Portal>
</ContextMenu.Root>
