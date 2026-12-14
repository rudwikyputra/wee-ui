<script lang="ts">
	import Avatar from '#lib/components/ui/Avatar.svelte';
</script>

<div class="flex flex-wrap items-center gap-4">
	<div class="flex flex-col items-center gap-1.5">
		<Avatar alt="Rina Halim" />
		<span class="text-xs text-muted-foreground">Auto (2)</span>
	</div>
	<div class="flex flex-col items-center gap-1.5">
		<Avatar alt="Nadia" />
		<span class="text-xs text-muted-foreground">Auto (1)</span>
	</div>
	<div class="flex flex-col items-center gap-1.5">
		<Avatar alt="Sari Dewi" fallback="WK" />
		<span class="text-xs text-muted-foreground">Custom</span>
	</div>
	<div class="flex flex-col items-center gap-1.5">
		<Avatar src="data:image/png;base64,invalid" alt="Bayu Pratama" />
		<span class="text-xs text-muted-foreground">Broken src</span>
	</div>
	<div class="flex flex-col items-center gap-1.5">
		<Avatar />
		<span class="text-xs text-muted-foreground">Icon</span>
	</div>
</div>
