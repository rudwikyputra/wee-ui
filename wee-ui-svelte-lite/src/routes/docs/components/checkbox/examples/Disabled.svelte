<script lang="ts">
	import Checkbox from '#lib/components/ui/Checkbox.svelte';
</script>

<div class="space-y-3">
	<Checkbox label="Unchecked and disabled" disabled />
	<Checkbox label="Checked and disabled" checked disabled />
	<Checkbox label="Indeterminate and disabled" indeterminate disabled />
</div>
