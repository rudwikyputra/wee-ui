<script lang="ts">
	import Checkbox from '#lib/components/ui/Checkbox.svelte';

	type Permission = {
		id: string;
		label: string;
		checked: boolean;
	};

	let permissions = $state<Permission[]>([
		{ id: 'read', label: 'Read repositories', checked: true },
		{ id: 'write', label: 'Push commits', checked: false },
		{ id: 'admin', label: 'Manage billing', checked: false }
	]);

	const checkedCount = $derived(permissions.filter((item) => item.checked).length);
	const allChecked = $derived(checkedCount === permissions.length);
	const someChecked = $derived(checkedCount > 0 && checkedCount < permissions.length);

	function toggleAll(next: boolean) {
		for (const item of permissions) {
			item.checked = next;
		}
	}
</script>

<div class="w-full max-w-xs space-y-3">
	<Checkbox
		checked={allChecked}
		indeterminate={someChecked}
		onCheckedChange={toggleAll}
		label="Select all"
	/>
	<div class="space-y-2.5 border-l border-border pl-6">
		{#each permissions as item (item.id)}
			<Checkbox bind:checked={item.checked} label={item.label} />
		{/each}
	</div>
</div>
