<script lang="ts">
	import { Highlighter, Star, TextAlignCenter, TextAlignEnd, TextAlignStart } from 'lucide-svelte';
	import Toggle from '#lib/components/ui/Toggle.svelte';
	import ToggleGroup, { type ToggleGroupItem } from '#lib/components/ui/ToggleGroup.svelte';

	const alignments: ToggleGroupItem[] = [
		{ value: 'start', icon: TextAlignStart, ariaLabel: 'Align left' },
		{ value: 'center', icon: TextAlignCenter, ariaLabel: 'Align center' },
		{ value: 'end', icon: TextAlignEnd, ariaLabel: 'Align right' }
	];

	let starred = $state(true);
	let highlighted = $state(false);
	let alignment = $state('start');
</script>

<div class="flex flex-wrap items-center gap-3">
	<Toggle variant="outline" size="icon" bind:pressed={starred} aria-label="Star item">
		<Star class="h-4 w-4" />
	</Toggle>
	<Toggle size="icon" bind:pressed={highlighted} aria-label="Toggle highlight">
		<Highlighter class="h-4 w-4" />
	</Toggle>
	<div class="h-5 w-px bg-border" aria-hidden="true"></div>
	<ToggleGroup size="icon" items={alignments} bind:value={alignment} aria-label="Text alignment" />
</div>
