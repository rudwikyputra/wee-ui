<script lang="ts" module>
	export type CommandIcon =
		| 'dashboard'
		| 'users'
		| 'billing'
		| 'settings'
		| 'sun'
		| 'moon'
		| 'plus'
		| 'download'
		| 'sparkles';

	export type CommandItem = {
		id: string;
		label: string;
		description?: string;
		group: string;
		shortcut?: string;
		badge?: string;
		disabled?: boolean;
		icon?: CommandIcon;
	};
</script>

<script lang="ts">
	import {
		CreditCard,
		Download,
		LayoutDashboard,
		Moon,
		Plus,
		Settings,
		Sparkles,
		Sun,
		Users
	} from 'lucide-svelte';
	import Command, {
		type CommandEntry,
		type CommandIconComponent
	} from '#lib/components/ui/Command.svelte';

	type Props = {
		open?: boolean;
		items: CommandItem[];
		onSelect?: (item: CommandItem) => void;
	};

	let { open = $bindable(false), items, onSelect }: Props = $props();

	const iconMap: Record<CommandIcon, CommandIconComponent> = {
		dashboard: LayoutDashboard,
		users: Users,
		billing: CreditCard,
		settings: Settings,
		sun: Sun,
		moon: Moon,
		plus: Plus,
		download: Download,
		sparkles: Sparkles
	};

	const mappedItems = $derived<CommandEntry[]>(
		items.map((item) => ({
			id: item.id,
			label: item.label,
			description: item.description,
			group: item.group,
			shortcut: item.shortcut,
			badge: item.badge,
			disabled: item.disabled,
			icon: item.icon ? iconMap[item.icon] : Sparkles
		}))
	);

	function handleSelect(entry: CommandEntry) {
		const original = items.find((item) => item.id === entry.id);
		if (original) {
			onSelect?.(original);
		}
	}
</script>

<Command dialog shortcut bind:open items={mappedItems} onSelect={handleSelect} />
