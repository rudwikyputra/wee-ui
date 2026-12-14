<script lang="ts">
	import { Archive } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast } from '#lib/components/ui/toast.svelte.ts';

	let archived = $state(false);

	function archiveItem() {
		archived = true;
		toast('Project archived', {
			description: 'Moved "Marketing Site" to Archive.',
			action: {
				label: 'Undo',
				onClick: () => {
					archived = false;
					toast.info('Project restored', {
						description: '"Marketing Site" is active again.'
					});
				}
			}
		});
	}
</script>

<div class="flex flex-col items-center gap-2">
	<Button variant="outline" onclick={archiveItem} disabled={archived}>
		<Archive class="h-4 w-4" />
		{archived ? 'Project archived' : 'Archive project'}
	</Button>
	{#if archived}
		<p class="text-xs text-muted-foreground">Use Undo in the toast to restore.</p>
	{/if}
</div>

<Toast />
