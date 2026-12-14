<script lang="ts">
	import { goto } from '$app/navigation';
	import { BookOpen, Component as ComponentIcon, Layers, Moon, Sun } from 'lucide-svelte';
	import Command, { type CommandEntry } from '#lib/components/ui/Command.svelte';
	import { withBase } from '#lib/docs/paths.ts';
	import { docsSearchIndex, type DocsSearchKind } from '#lib/docs/search.ts';
	import { theme } from '#lib/stores/theme.svelte.ts';

	type Props = {
		open?: boolean;
	};

	let { open = $bindable(false) }: Props = $props();

	const iconByKind: Record<DocsSearchKind, typeof BookOpen> = {
		guide: BookOpen,
		component: ComponentIcon,
		block: Layers
	};

	const searchItems = $derived<CommandEntry[]>([
		...docsSearchIndex.map((entry) => ({
			id: entry.id,
			label: entry.title,
			description: entry.description,
			group: entry.group,
			badge: entry.badge,
			keywords: entry.keywords,
			icon: iconByKind[entry.kind],
			value: `${entry.title} ${entry.id}`
		})),
		{
			id: 'action:toggle-theme',
			label: theme.resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
			description: 'Toggle between Warm Paper light and Deep Charcoal dark themes',
			group: 'Actions',
			keywords: ['theme', 'dark', 'light', 'appearance'],
			icon: theme.resolved === 'dark' ? Sun : Moon
		}
	]);

	function handleSelect(item: CommandEntry) {
		if (item.id === 'action:toggle-theme') {
			theme.toggle();
			return;
		}
		void goto(withBase(item.id));
	}
</script>

<Command
	dialog
	shortcut
	bind:open
	title="Search documentation"
	placeholder="Search docs, components, props..."
	emptyText="No docs or components match your query."
	items={searchItems}
	onSelect={handleSelect}
/>
