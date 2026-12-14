<script lang="ts">
	import {
		Bold,
		ChevronDown,
		Italic,
		Redo2,
		Send,
		TextAlignCenter,
		TextAlignEnd,
		TextAlignStart,
		Underline,
		Undo2
	} from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import ButtonGroup from '#lib/components/ui/ButtonGroup.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import { cn } from '#lib/utils/cn.ts';

	let bold = $state(true);
	let italic = $state(false);
	let underline = $state(false);
	let align = $state<'left' | 'center' | 'right'>('left');
	let status = $state('Draft saved');

	const alignClasses = {
		left: 'text-left',
		center: 'text-center',
		right: 'text-right'
	} as const;

	const alignments = [
		{ value: 'left', label: 'Align left', icon: TextAlignStart },
		{ value: 'center', label: 'Align center', icon: TextAlignCenter },
		{ value: 'right', label: 'Align right', icon: TextAlignEnd }
	] as const;

	function resetFormatting() {
		bold = false;
		italic = false;
		underline = false;
		align = 'left';
		status = 'Formatting reset';
	}
</script>

<Card class="w-full max-w-lg space-y-4">
	<div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
		<div class="flex flex-wrap items-center gap-2">
			<ButtonGroup aria-label="History">
				<Button
					variant="outline"
					size="icon"
					aria-label="Reset formatting"
					onclick={resetFormatting}
				>
					<Undo2 class="h-4 w-4" />
				</Button>
				<Button
					variant="outline"
					size="icon"
					aria-label="Restore sample style"
					onclick={() => {
						bold = true;
						status = 'Sample style applied';
					}}
				>
					<Redo2 class="h-4 w-4" />
				</Button>
			</ButtonGroup>

			<ButtonGroup aria-label="Text style">
				<Button
					variant={bold ? 'secondary' : 'outline'}
					size="icon"
					aria-label="Bold"
					aria-pressed={bold}
					onclick={() => (bold = !bold)}
				>
					<Bold class="h-4 w-4" />
				</Button>
				<Button
					variant={italic ? 'secondary' : 'outline'}
					size="icon"
					aria-label="Italic"
					aria-pressed={italic}
					onclick={() => (italic = !italic)}
				>
					<Italic class="h-4 w-4" />
				</Button>
				<Button
					variant={underline ? 'secondary' : 'outline'}
					size="icon"
					aria-label="Underline"
					aria-pressed={underline}
					onclick={() => (underline = !underline)}
				>
					<Underline class="h-4 w-4" />
				</Button>
			</ButtonGroup>

			<ButtonGroup aria-label="Text alignment">
				{#each alignments as item (item.value)}
					{@const Icon = item.icon}
					<Button
						variant={align === item.value ? 'secondary' : 'outline'}
						size="icon"
						aria-label={item.label}
						aria-pressed={align === item.value}
						onclick={() => (align = item.value)}
					>
						<Icon class="h-4 w-4" />
					</Button>
				{/each}
			</ButtonGroup>
		</div>
	</div>

	<div class="rounded-lg border border-border bg-surface-subtle/50 p-4">
		<p
			class={cn(
				'text-sm leading-relaxed text-foreground transition-all',
				alignClasses[align],
				bold && 'font-semibold',
				italic && 'italic',
				underline && 'underline underline-offset-4'
			)}
		>
			Wee UI v0.1 introduces joined button bars with seamless borders, tactile focus rings, and
			optional crisp dividers.
		</p>
	</div>

	<div class="flex flex-wrap items-center justify-between gap-3">
		<span class="font-mono text-xs text-muted-foreground tabular-nums" aria-live="polite">
			{status}
		</span>

		<ButtonGroup divided aria-label="Publish actions">
			<Button size="sm" onclick={() => (status = 'Published just now')}>
				<Send class="h-3.5 w-3.5" />
				Publish note
			</Button>
			<Button
				size="sm"
				aria-label="Schedule publish"
				onclick={() => (status = 'Scheduled for tomorrow')}
			>
				<ChevronDown class="h-3.5 w-3.5" />
			</Button>
		</ButtonGroup>
	</div>
</Card>
