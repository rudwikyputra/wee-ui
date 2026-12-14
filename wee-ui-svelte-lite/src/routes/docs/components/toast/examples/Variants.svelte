<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast } from '#lib/components/ui/toast.svelte.ts';

	const variants = [
		{
			id: 'default',
			label: 'Default',
			trigger: () => toast('Draft saved', { description: 'Last edited just now.' })
		},
		{
			id: 'success',
			label: 'Success',
			trigger: () =>
				toast.success('Deployment complete', { description: 'v2.4.0 is live in production.' })
		},
		{
			id: 'error',
			label: 'Error',
			trigger: () =>
				toast.error('Payment failed', { description: 'Card ending in 4242 was declined.' })
		},
		{
			id: 'warning',
			label: 'Warning',
			trigger: () =>
				toast.warning('Storage almost full', { description: '92% of your 10 GB quota is used.' })
		},
		{
			id: 'info',
			label: 'Info',
			trigger: () =>
				toast.info('New update available', { description: 'Refresh the page to load v2.5.' })
		},
		{
			id: 'loading',
			label: 'Loading',
			trigger: () =>
				toast.loading('Generating export…', {
					description: 'Click the close button or Dismiss all to clear.'
				})
		}
	] as const;
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
	{#each variants as item (item.id)}
		<Button variant="outline" size="sm" onclick={item.trigger}>{item.label}</Button>
	{/each}
	<Button variant="ghost" size="sm" onclick={() => toast.dismiss()}>Dismiss all</Button>
</div>

<Toast />
