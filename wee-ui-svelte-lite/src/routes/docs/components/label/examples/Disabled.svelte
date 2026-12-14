<script lang="ts">
	import Input from '#lib/components/ui/Input.svelte';
	import Label from '#lib/components/ui/Label.svelte';
</script>

<div class="w-full max-w-xs space-y-4">
	<div class="space-y-1.5">
		<Label for="disabled-workspace" disabled>Workspace ID</Label>
		<Input id="disabled-workspace" value="ws_8f2k1" disabled />
	</div>

	<div class="flex items-center gap-2">
		<input
			id="disabled-terms"
			type="checkbox"
			disabled
			class="peer h-4 w-4 rounded border-border accent-primary disabled:cursor-not-allowed disabled:opacity-50"
		/>
		<Label for="disabled-terms">Accept terms</Label>
	</div>
</div>
