<script lang="ts">
	import { House } from 'lucide-svelte';
	import Breadcrumb, { type BreadcrumbItem } from '#lib/components/ui/Breadcrumb.svelte';

	const items: BreadcrumbItem[] = [
		{ label: 'Home', href: '#', icon: House },
		{ label: 'Components', href: '#' },
		{ label: 'Breadcrumb' }
	];
</script>

<Breadcrumb {items} />
