<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Popover from '#lib/components/ui/Popover.svelte';

	let open = $state(false);
	let width = $state('1280');
	let height = $state('720');

	function save(event: SubmitEvent) {
		event.preventDefault();
		open = false;
	}
</script>

<Popover bind:open align="start" label="Canvas size">
	{#snippet trigger({ props })}
		<Button variant="outline" {...props}>
			Canvas <span class="font-mono tabular-nums">{width}×{height}</span>
		</Button>
	{/snippet}
	<form class="space-y-3" onsubmit={save}>
		<p class="font-medium">Canvas size</p>
		<div class="grid grid-cols-2 gap-2">
			<Input
				label="Width"
				bind:value={width}
				inputmode="numeric"
				inputClass="font-mono tabular-nums"
			/>
			<Input
				label="Height"
				bind:value={height}
				inputmode="numeric"
				inputClass="font-mono tabular-nums"
			/>
		</div>
		<div class="flex justify-end gap-2">
			<Button variant="ghost" size="sm" onclick={() => (open = false)}>Cancel</Button>
			<Button type="submit" size="sm">Apply</Button>
		</div>
	</form>
</Popover>
