<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast, type ToastPosition } from '#lib/components/ui/toast.svelte.ts';

	const positions: ToastPosition[] = [
		'top-left',
		'top-center',
		'top-right',
		'bottom-left',
		'bottom-center',
		'bottom-right'
	];

	function showAt(pos: ToastPosition) {
		toast.info(`Toast at ${pos}`, {
			position: pos,
			description: 'Rendered in its own corner stack.'
		});
	}
</script>

<div class="grid max-w-md grid-cols-3 gap-2">
	{#each positions as pos (pos)}
		<Button variant="outline" size="sm" onclick={() => showAt(pos)}>{pos}</Button>
	{/each}
</div>

<Toast />
