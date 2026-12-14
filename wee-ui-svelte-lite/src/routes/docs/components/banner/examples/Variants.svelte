<script lang="ts">
	import Banner from '#lib/components/ui/Banner.svelte';
</script>

<div class="flex w-full max-w-2xl flex-col gap-3">
	<Banner variant="info">
		Scheduled maintenance window on Sunday at <span class="font-mono tabular-nums">02:00 UTC</span>.
	</Banner>
	<Banner variant="promo">
		New: StatCard and StatusDot components are now available in the registry.
	</Banner>
	<Banner variant="warning">
		Your API rate limit is at <span class="font-mono tabular-nums">85%</span> of its monthly quota.
	</Banner>
	<Banner variant="success">
		All regions are operational following the latest cluster upgrade.
	</Banner>
</div>
