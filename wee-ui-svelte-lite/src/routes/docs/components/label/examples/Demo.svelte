<script lang="ts">
	import Input from '#lib/components/ui/Input.svelte';
	import Label from '#lib/components/ui/Label.svelte';
</script>

<div class="w-full max-w-xs space-y-1.5">
	<Label for="demo-email">Email</Label>
	<Input id="demo-email" type="email" placeholder="you@example.com" />
</div>
