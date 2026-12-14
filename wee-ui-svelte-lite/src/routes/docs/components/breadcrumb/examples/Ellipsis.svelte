<script lang="ts">
	import { House } from 'lucide-svelte';
	import Breadcrumb, { type BreadcrumbItem } from '#lib/components/ui/Breadcrumb.svelte';

	const items: BreadcrumbItem[] = [
		{ label: 'Home', href: '#', icon: House },
		{ label: 'Workspace', href: '#' },
		{ label: 'Engineering', href: '#' },
		{ label: 'Design System', href: '#' },
		{ label: 'Breadcrumb' }
	];
</script>

<Breadcrumb {items} maxItems={3} />
