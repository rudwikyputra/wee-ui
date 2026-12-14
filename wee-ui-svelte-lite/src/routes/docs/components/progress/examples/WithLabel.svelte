<script lang="ts">
	import Progress from '#lib/components/ui/Progress.svelte';
</script>

<div class="w-full max-w-sm space-y-4">
	<Progress value={42} label="Indexing files" showValue />
	<Progress value={18} max={24} label="18 of 24 invoices sent" showValue color="mint" />
</div>
