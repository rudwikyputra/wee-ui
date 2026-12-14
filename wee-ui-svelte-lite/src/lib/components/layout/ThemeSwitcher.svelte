<script lang="ts">
	import { Moon, Sun } from 'lucide-svelte';
	import { theme } from '#lib/stores/theme.svelte.js';
	import Button from '#lib/components/ui/Button.svelte';

	let { class: className = '' }: { class?: string } = $props();
</script>

<Button
	variant="ghost"
	size="icon"
	class={className}
	onclick={() => theme.toggle()}
	aria-label={theme.resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
	title={theme.resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
>
	{#if theme.resolved === 'dark'}
		<Sun class="h-4 w-4 text-pop-amber" />
	{:else}
		<Moon class="h-4 w-4 text-foreground" />
	{/if}
</Button>
