<script lang="ts">
	import {
		Bold,
		Code,
		Highlighter,
		Italic,
		TextAlignCenter,
		TextAlignEnd,
		TextAlignStart,
		Underline
	} from 'lucide-svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Toggle from '#lib/components/ui/Toggle.svelte';
	import ToggleGroup, { type ToggleGroupItem } from '#lib/components/ui/ToggleGroup.svelte';
	import { cn } from '#lib/utils/cn.ts';

	const styleItems: ToggleGroupItem[] = [
		{ value: 'bold', icon: Bold, ariaLabel: 'Bold' },
		{ value: 'italic', icon: Italic, ariaLabel: 'Italic' },
		{ value: 'underline', icon: Underline, ariaLabel: 'Underline' },
		{ value: 'code', icon: Code, ariaLabel: 'Inline code' }
	];

	const alignItems: ToggleGroupItem[] = [
		{ value: 'left', icon: TextAlignStart, ariaLabel: 'Align left' },
		{ value: 'center', icon: TextAlignCenter, ariaLabel: 'Align center' },
		{ value: 'right', icon: TextAlignEnd, ariaLabel: 'Align right' }
	];

	let formats = $state<string[]>(['bold']);
	let alignment = $state('left');
	let highlighted = $state(false);
</script>

<Card padding="none" class="w-full max-w-lg overflow-hidden">
	<div class="flex flex-wrap items-center gap-2 border-b border-border bg-surface-subtle/40 p-2">
		<ToggleGroup
			type="multiple"
			variant="default"
			size="icon"
			items={styleItems}
			bind:value={formats}
			aria-label="Text styles"
		/>
		<div class="h-5 w-px bg-border" aria-hidden="true"></div>
		<ToggleGroup
			type="single"
			variant="default"
			size="icon"
			items={alignItems}
			bind:value={alignment}
			aria-label="Text alignment"
		/>
		<div class="h-5 w-px bg-border" aria-hidden="true"></div>
		<Toggle size="sm" bind:pressed={highlighted}>
			<Highlighter class="h-3.5 w-3.5" />
			Highlight
		</Toggle>
	</div>

	<div class="p-5">
		<p
			class={cn(
				'text-sm leading-relaxed text-foreground transition-all',
				alignment === 'center' && 'text-center',
				alignment === 'right' && 'text-right'
			)}
		>
			<span
				class={cn(
					'rounded px-1 py-0.5 transition-colors',
					formats.includes('bold') && 'font-semibold',
					formats.includes('italic') && 'italic',
					formats.includes('underline') && 'underline underline-offset-4',
					formats.includes('code') && 'bg-surface-subtle font-mono text-xs',
					highlighted && 'bg-pop-amber/20'
				)}
			>
				Tactile formatting controls keep editor toolbars crisp and predictable.
			</span>
		</p>
	</div>
</Card>
