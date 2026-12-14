<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast } from '#lib/components/ui/toast.svelte.ts';
</script>

<Button
	variant="outline"
	onclick={() =>
		toast.success('Changes saved', {
			description: 'Your workspace settings are now live.'
		})}
>
	Show toast
</Button>

<Toast />
