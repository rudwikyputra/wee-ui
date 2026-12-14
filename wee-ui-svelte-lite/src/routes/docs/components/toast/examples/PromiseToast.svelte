<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Toast from '#lib/components/ui/Toast.svelte';
	import { toast } from '#lib/components/ui/toast.svelte.ts';

	function syncSuccess() {
		const request = new Promise<{ count: number }>((resolve) => {
			setTimeout(() => resolve({ count: 12 }), 1300);
		});

		void toast.promise(request, {
			loading: 'Syncing invoices…',
			success: (data) => `Synced ${data.count} invoices`,
			error: 'Could not sync invoices',
			description: 'Ledger workspace'
		});
	}

	function syncFailure() {
		const request = new Promise<never>((_, reject) => {
			setTimeout(() => reject(new Error('Gateway timeout')), 1300);
		});

		void toast.promise(request, {
			loading: 'Syncing invoices…',
			success: 'Invoices synced',
			error: (err) => (err instanceof Error ? err.message : 'Sync failed')
		});
	}
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
	<Button variant="primary" size="sm" onclick={syncSuccess}>Promise (success)</Button>
	<Button variant="outline" size="sm" onclick={syncFailure}>Promise (error)</Button>
</div>

<Toast />
