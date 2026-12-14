<script lang="ts">
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { CommandPalette, type CommandItem } from '#lib/components/blocks/index.ts';
	import AppSidebar from '#lib/components/layout/AppSidebar.svelte';
	import TopNavbar from '#lib/components/layout/TopNavbar.svelte';
	import { commandItems, currentUser, notifications } from '#lib/data/mock.ts';
	import { componentGroups } from '#lib/docs/nav.ts';
	import { theme } from '#lib/stores/theme.svelte.ts';

	let { children }: { children: Snippet } = $props();

	let sidebarCollapsed = $state(false);
	let mobileOpen = $state(false);
	let commandOpen = $state(false);

	function handleCommandSelect(item: CommandItem) {
		if (item.id === 'toggle-theme') {
			theme.toggle();
			return;
		}
		if (item.id === 'nav-overview') {
			void goto(resolve('/(app)'));
			return;
		}
		if (item.id === 'nav-components') {
			void goto(resolve('/(app)/components'));
			return;
		}
		if (item.id === 'action-new-report' && typeof window !== 'undefined') {
			window.dispatchEvent(new CustomEvent('wee:new-report'));
			return;
		}
		if (item.id === 'action-export-csv' && typeof window !== 'undefined') {
			window.dispatchEvent(new CustomEvent('wee:export-csv'));
		}
	}
</script>

<div class="flex min-h-screen bg-background text-foreground">
	<AppSidebar
		collapsed={sidebarCollapsed}
		{mobileOpen}
		{componentGroups}
		onToggleCollapse={() => (sidebarCollapsed = !sidebarCollapsed)}
		onCloseMobile={() => (mobileOpen = false)}
	/>

	<div class="flex min-w-0 flex-1 flex-col">
		<TopNavbar
			onOpenMobile={() => (mobileOpen = true)}
			onOpenCommandPalette={() => (commandOpen = true)}
			user={currentUser}
			{notifications}
		/>

		<main class="flex-1 p-6">
			{@render children()}
		</main>
	</div>
</div>

<CommandPalette bind:open={commandOpen} items={commandItems} onSelect={handleCommandSelect} />
