<script lang="ts">
	import Input from '#lib/components/ui/Input.svelte';
	import Label from '#lib/components/ui/Label.svelte';
</script>

<div class="w-full max-w-xs space-y-1.5">
	<Label for="optional-phone" optional>Phone number</Label>
	<Input id="optional-phone" type="tel" placeholder="+1 (555) 012-3456" />
</div>
