<script lang="ts">
	import Separator from '#lib/components/ui/Separator.svelte';
</script>

<div class="w-full max-w-xs">
	<p class="text-sm font-semibold text-foreground">Wee UI</p>
	<p class="text-xs text-muted-foreground">Playful Minimalism for Svelte 5.</p>
	<Separator class="my-4" />
	<div class="flex h-5 items-center gap-3 text-xs text-muted-foreground">
		<span>Docs</span>
		<Separator orientation="vertical" />
		<span>Blocks</span>
		<Separator orientation="vertical" />
		<span>Registry</span>
	</div>
</div>
