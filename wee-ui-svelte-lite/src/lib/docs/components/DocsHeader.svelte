<script lang="ts">
	import { Menu, Search } from 'lucide-svelte';
	import GithubIcon from './GithubIcon.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Kbd from '#lib/components/ui/Kbd.svelte';
	import ThemeSwitcher from '#lib/components/layout/ThemeSwitcher.svelte';
	import WeeBrand from '#lib/components/layout/WeeBrand.svelte';
	import { repoUrl, withBase } from '../paths.ts';

	type Props = {
		onOpenMenu?: () => void;
		onOpenSearch?: () => void;
	};

	let { onOpenMenu, onOpenSearch }: Props = $props();
</script>

<header
	class="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface/85 px-4 backdrop-blur-md lg:px-6"
>
	<Button
		variant="ghost"
		size="icon"
		class="lg:hidden"
		onclick={onOpenMenu}
		aria-label="Open docs menu"
	>
		<Menu class="h-4 w-4" />
	</Button>

	<a
		href={withBase('/docs')}
		class="flex items-center gap-2 font-semibold tracking-tight transition-opacity hover:opacity-90"
	>
		<WeeBrand edition="lite" />
		<span
			class="rounded-full border border-border bg-surface-subtle px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
		>
			Docs
		</span>
	</a>

	<nav aria-label="Site" class="ml-4 hidden items-center gap-1 text-sm md:flex">
		<a
			href={withBase('/docs/components')}
			class="rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
		>
			Components
		</a>
		<a
			href={withBase('/')}
			class="rounded-lg px-2.5 py-1.5 text-muted-foreground transition-colors hover:text-foreground"
		>
			Dashboard demo
		</a>
	</nav>

	<div class="ml-auto flex items-center gap-2">
		<button
			type="button"
			onclick={onOpenSearch}
			class="inline-flex h-9 cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-surface-subtle/70 px-3 text-xs text-muted-foreground transition-all duration-150 hover:border-primary/40 hover:text-foreground active:scale-[0.98]"
			aria-label="Search docs"
		>
			<Search class="h-3.5 w-3.5" />
			<span class="hidden sm:inline">Search docs...</span>
			<span class="hidden items-center gap-0.5 sm:inline-flex">
				<Kbd size="sm">⌘</Kbd><Kbd size="sm">K</Kbd>
			</span>
		</button>
		<Button
			variant="ghost"
			size="icon"
			href={repoUrl}
			target="_blank"
			rel="noreferrer"
			aria-label="Wee UI on GitHub"
		>
			<GithubIcon class="h-4 w-4" />
		</Button>
		<ThemeSwitcher />
	</div>
</header>
