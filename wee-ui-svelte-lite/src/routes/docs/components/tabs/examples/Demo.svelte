<script lang="ts">
	import { Tabs as BitsTabs } from 'bits-ui';
	import Tabs, { type TabItem } from '#lib/components/ui/Tabs.svelte';

	const items: TabItem[] = [
		{ value: 'account', label: 'Account' },
		{ value: 'billing', label: 'Billing' },
		{ value: 'team', label: 'Team' }
	];

	let value = $state('account');
</script>

<Tabs {items} bind:value class="max-w-sm" listClass="mb-3">
	<BitsTabs.Content value="account">
		<p class="text-sm text-muted-foreground">Update your name, photo and email.</p>
	</BitsTabs.Content>
	<BitsTabs.Content value="billing">
		<p class="text-sm text-muted-foreground">Change your plan and payment method.</p>
	</BitsTabs.Content>
	<BitsTabs.Content value="team">
		<p class="text-sm text-muted-foreground">Invite people and set their roles.</p>
	</BitsTabs.Content>
</Tabs>
