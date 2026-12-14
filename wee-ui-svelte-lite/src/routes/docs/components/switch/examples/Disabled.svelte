<script lang="ts">
	import Switch from '#lib/components/ui/Switch.svelte';
</script>

<div class="flex flex-wrap items-center gap-6">
	<Switch label="Disabled off" disabled />
	<Switch label="Disabled on" checked disabled />
</div>
