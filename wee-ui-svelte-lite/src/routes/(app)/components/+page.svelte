<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		AlertCircle,
		ArrowRight,
		Bell,
		Layers,
		Mail,
		PanelLeft,
		PanelRight,
		Search,
		Sparkles
	} from 'lucide-svelte';
	import {
		Badge,
		Button,
		Card,
		Dialog,
		Input,
		SlideOverDrawer,
		Table,
		Tabs,
		type BadgeVariant,
		type TabItem
	} from '#lib/components/ui/index.ts';
	import { componentMetas } from '#lib/docs/nav.ts';
	import { withBase } from '#lib/docs/paths.ts';

	let searchQuery = $state('Wee UI');
	let emailValue = $state('rudwiky@weeui.dev');
	let domainValue = $state('invalid domain');

	let activeTab = $state('overview');
	let compactTab = $state('all');

	let demoDialogOpen = $state(false);
	let drawerOpen = $state(false);
	let drawerSide = $state<'right' | 'left'>('right');

	const tabItems: TabItem[] = [
		{ value: 'overview', label: 'Overview', badge: 'New' },
		{ value: 'tokens', label: 'Design Tokens' },
		{ value: 'accessibility', label: 'A11y', badge: 'ARIA' },
		{ value: 'pro', label: 'Pro Blocks', disabled: true }
	];

	const compactTabItems: TabItem[] = [
		{ value: 'all', label: 'All' },
		{ value: 'primitives', label: 'Primitives', badge: '8' },
		{ value: 'blocks', label: 'Blocks', badge: '5' }
	];

	const tokens = [
		{
			name: 'background',
			varName: '--background',
			swatchClass: 'bg-background border border-border'
		},
		{ name: 'surface', varName: '--surface', swatchClass: 'bg-surface border border-border' },
		{
			name: 'surface-subtle',
			varName: '--surface-subtle',
			swatchClass: 'bg-surface-subtle border border-border'
		},
		{ name: 'border', varName: '--border', swatchClass: 'bg-border' },
		{ name: 'primary', varName: '--primary', swatchClass: 'bg-primary' },
		{ name: 'pop-mint', varName: '--color-pop-mint', swatchClass: 'bg-pop-mint' },
		{ name: 'pop-amber', varName: '--color-pop-amber', swatchClass: 'bg-pop-amber' },
		{ name: 'pop-coral', varName: '--color-pop-coral', swatchClass: 'bg-pop-coral' },
		{ name: 'pop-sky', varName: '--color-pop-sky', swatchClass: 'bg-pop-sky' }
	];

	const badgeVariants: Array<{ variant: BadgeVariant; label: string }> = [
		{ variant: 'default', label: 'Default' },
		{ variant: 'violet', label: 'Violet' },
		{ variant: 'mint', label: 'Mint' },
		{ variant: 'amber', label: 'Amber' },
		{ variant: 'coral', label: 'Coral' },
		{ variant: 'sky', label: 'Sky' },
		{ variant: 'outline', label: 'Outline' }
	];

	const primitiveInventory = [
		{
			name: 'Button',
			base: 'Native button / anchor',
			highlights: '5 variants, 4 sizes, tactile active:scale-[0.98]',
			status: 'Ready',
			badgeVariant: 'mint' as BadgeVariant
		},
		{
			name: 'Card',
			base: 'Layered container',
			highlights: '1px hairline border, hoverable accent state',
			status: 'Ready',
			badgeVariant: 'mint' as BadgeVariant
		},
		{
			name: 'Badge',
			base: 'Status pill',
			highlights: '7 color tokens, optional colored status dot',
			status: 'Ready',
			badgeVariant: 'mint' as BadgeVariant
		},
		{
			name: 'Input',
			base: 'Accessible field',
			highlights: 'Bindable value, leading/trailing snippets, error ring',
			status: 'Ready',
			badgeVariant: 'mint' as BadgeVariant
		},
		{
			name: 'Tabs',
			base: 'Bits UI Tabs',
			highlights: 'Segmented pill bar, badges, keyboard navigation',
			status: 'Ready',
			badgeVariant: 'violet' as BadgeVariant
		},
		{
			name: 'Dialog',
			base: 'Bits UI Dialog',
			highlights: 'forceMount + fade/scale Svelte transitions, focus trap',
			status: 'Ready',
			badgeVariant: 'violet' as BadgeVariant
		},
		{
			name: 'SlideOverDrawer',
			base: 'Bits UI Dialog',
			highlights: 'Left/right fly transitions, sticky header & footer',
			status: 'Ready',
			badgeVariant: 'violet' as BadgeVariant
		},
		{
			name: 'Table',
			base: 'Semantic HTML table',
			highlights: 'Responsive horizontal scroll, hairline divide-y rows',
			status: 'Ready',
			badgeVariant: 'sky' as BadgeVariant
		}
	];

	function openDrawer(side: 'right' | 'left') {
		drawerSide = side;
		drawerOpen = true;
	}
</script>

<div class="mx-auto max-w-7xl space-y-6">
	<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<div class="flex flex-wrap items-center gap-2">
				<h2 class="text-2xl font-bold tracking-tight text-foreground">Components</h2>
				<Badge variant="violet" dot class="font-mono tabular-nums">
					{componentMetas.length} Components
				</Badge>
			</div>
			<p class="mt-1 text-sm text-muted-foreground">
				Interactive showcase of Wee UI core primitives, tactile states, and Full Teal Flow design
				tokens.
			</p>
		</div>

		<div class="flex items-center gap-2">
			<Button href={withBase('/docs/components')} variant="primary" size="sm">
				Browse All Docs
				<ArrowRight class="h-3.5 w-3.5" />
			</Button>
			<Button href={resolve('/(app)')} variant="outline" size="sm">Back to Overview</Button>
		</div>
	</div>

	<Card padding="lg">
		<div class="mb-4 flex items-center justify-between gap-2">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Design Tokens</h3>
				<p class="text-xs text-muted-foreground">
					Warm Paper light mode &amp; Deep Charcoal dark mode powered by Tailwind CSS v4
					<code class="font-mono text-foreground">@theme</code>.
				</p>
			</div>
			<Badge variant="default" class="font-mono text-[11px]">src/app.css</Badge>
		</div>

		<div class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-9">
			{#each tokens as token (token.name)}
				<div class="rounded-lg border border-border bg-surface-subtle/40 p-2.5">
					<div class={`h-9 w-full rounded-md ${token.swatchClass}`}></div>
					<p class="mt-2 truncate text-xs font-medium text-foreground">{token.name}</p>
					<p class="truncate font-mono text-[10px] text-muted-foreground">{token.varName}</p>
				</div>
			{/each}
		</div>
	</Card>

	<div class="grid gap-4 lg:grid-cols-2">
		<Card padding="lg" class="space-y-5">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Buttons</h3>
				<p class="text-xs text-muted-foreground">
					Tactile <code class="font-mono">active:scale-[0.98]</code> feedback across 5 variants and 4
					sizes.
				</p>
			</div>

			<div class="space-y-3">
				<p class="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					Variants
				</p>
				<div class="flex flex-wrap items-center gap-2">
					<Button variant="primary">Primary</Button>
					<Button variant="secondary">Secondary</Button>
					<Button variant="outline">Outline</Button>
					<Button variant="ghost">Ghost</Button>
					<Button variant="destructive">Destructive</Button>
					<Button variant="primary" disabled>Disabled</Button>
				</div>
			</div>

			<div class="space-y-3 border-t border-border pt-4">
				<p class="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					Sizes
				</p>
				<div class="flex flex-wrap items-center gap-2">
					<Button variant="outline" size="sm">Small</Button>
					<Button variant="outline" size="md">Medium</Button>
					<Button variant="outline" size="lg">Large</Button>
					<Button variant="secondary" size="icon" aria-label="Notification demo">
						<Bell class="h-4 w-4" />
					</Button>
				</div>
			</div>
		</Card>

		<Card padding="lg" class="space-y-5">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Badges</h3>
				<p class="text-xs text-muted-foreground">
					Playful accent status pills with optional colored indicator dots.
				</p>
			</div>

			<div class="space-y-3">
				<p class="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					Solid &amp; Outline
				</p>
				<div class="flex flex-wrap items-center gap-2">
					{#each badgeVariants as item (item.variant)}
						<Badge variant={item.variant}>{item.label}</Badge>
					{/each}
				</div>
			</div>

			<div class="space-y-3 border-t border-border pt-4">
				<p class="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					With Status Dot
				</p>
				<div class="flex flex-wrap items-center gap-2">
					{#each badgeVariants as item (item.variant)}
						<Badge variant={item.variant} dot>{item.label}</Badge>
					{/each}
				</div>
			</div>
		</Card>

		<Card padding="lg" class="space-y-4">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Inputs</h3>
				<p class="text-xs text-muted-foreground">
					Bindable Svelte 5 inputs with leading icons, hints, and error states.
				</p>
			</div>

			<div class="space-y-3.5">
				<Input label="Workspace Search" placeholder="Search components..." bind:value={searchQuery}>
					{#snippet leading()}
						<Search class="h-4 w-4" />
					{/snippet}
					{#snippet trailing()}
						<span class="font-mono text-[11px] text-muted-foreground tabular-nums">
							{searchQuery.length} chars
						</span>
					{/snippet}
				</Input>

				<Input
					label="Notification Email"
					type="email"
					hint="We only send weekly digest updates."
					bind:value={emailValue}
				>
					{#snippet leading()}
						<Mail class="h-4 w-4" />
					{/snippet}
				</Input>

				<div class="grid gap-3 sm:grid-cols-2">
					<Input
						label="Custom Domain"
						error="Please enter a valid domain name."
						bind:value={domainValue}
					>
						{#snippet trailing()}
							<AlertCircle class="h-4 w-4 text-pop-coral" />
						{/snippet}
					</Input>
					<Input label="Plan Tier (Disabled)" value="Wee UI Lite — MIT" disabled />
				</div>
			</div>
		</Card>

		<div class="space-y-4">
			<Card padding="lg" class="space-y-4">
				<div class="flex items-center justify-between gap-2">
					<div>
						<h3 class="text-sm font-semibold text-foreground">Segmented Tabs</h3>
						<p class="text-xs text-muted-foreground">
							Built on Bits UI <code class="font-mono">Tabs</code> with keyboard arrow support.
						</p>
					</div>
					<Badge variant="default" class="font-mono text-[11px]">
						active: {activeTab}
					</Badge>
				</div>

				<Tabs bind:value={activeTab} items={tabItems} size="md" />

				<div class="border-t border-border pt-4">
					<div class="mb-2 flex items-center justify-between">
						<span class="text-xs font-medium text-muted-foreground">Compact (sm)</span>
						<span class="font-mono text-[11px] text-muted-foreground">{compactTab}</span>
					</div>
					<Tabs bind:value={compactTab} items={compactTabItems} size="sm" />
				</div>
			</Card>

			<Card padding="lg" class="space-y-4">
				<div>
					<h3 class="text-sm font-semibold text-foreground">
						Modal Dialog &amp; Slide-Over Drawer
					</h3>
					<p class="text-xs text-muted-foreground">
						Smooth Svelte <code class="font-mono">scale</code> and
						<code class="font-mono">fly</code> transitions with focus trap &amp; Escape dismiss.
					</p>
				</div>

				<div class="flex flex-wrap items-center gap-2">
					<Button variant="primary" size="sm" onclick={() => (demoDialogOpen = true)}>
						<Sparkles class="h-3.5 w-3.5" />
						Open Dialog
					</Button>
					<Button variant="outline" size="sm" onclick={() => openDrawer('right')}>
						<PanelRight class="h-3.5 w-3.5" />
						Right Drawer
					</Button>
					<Button variant="outline" size="sm" onclick={() => openDrawer('left')}>
						<PanelLeft class="h-3.5 w-3.5" />
						Left Drawer
					</Button>
				</div>
			</Card>
		</div>
	</div>

	<div class="space-y-3">
		<div class="flex items-center gap-2">
			<Layers class="h-4 w-4 text-primary" />
			<h3 class="text-sm font-semibold text-foreground">Primitive Inventory (Table)</h3>
		</div>

		<Table caption="Wee UI Lite core components inventory">
			{#snippet header()}
				<tr>
					<th scope="col" class="px-5 py-3">Component</th>
					<th scope="col" class="px-4 py-3">Base Primitive</th>
					<th scope="col" class="px-4 py-3">Highlights</th>
					<th scope="col" class="px-4 py-3 text-right">Status</th>
				</tr>
			{/snippet}

			{#each primitiveInventory as row (row.name)}
				<tr class="transition-colors hover:bg-surface-subtle/50">
					<td class="px-5 py-3.5 font-mono text-xs font-semibold text-foreground">
						{row.name}.svelte
					</td>
					<td class="px-4 py-3.5 text-xs text-muted-foreground">{row.base}</td>
					<td class="px-4 py-3.5 text-xs text-foreground">{row.highlights}</td>
					<td class="px-4 py-3.5 text-right">
						<Badge variant={row.badgeVariant} dot>{row.status}</Badge>
					</td>
				</tr>
			{/each}
		</Table>
	</div>
</div>

<Dialog
	bind:open={demoDialogOpen}
	title="Wee UI Dialog"
	description="Accessible modal powered by Bits UI with smooth Svelte scale and backdrop fade."
	size="md"
>
	<div class="rounded-lg border border-border bg-surface-subtle/60 p-4 text-xs leading-relaxed">
		This modal traps keyboard focus automatically, restores focus when dismissed, and follows the
		Playful Minimalism layered surface palette in both Light and Dark mode.
	</div>

	{#snippet footer()}
		<Button variant="ghost" size="sm" onclick={() => (demoDialogOpen = false)}>Close</Button>
		<Button variant="primary" size="sm" onclick={() => (demoDialogOpen = false)}>
			Looks great
		</Button>
	{/snippet}
</Dialog>

<SlideOverDrawer
	bind:open={drawerOpen}
	title="Slide-Over Drawer"
	description={`Anchored on the ${drawerSide} edge with sticky header & footer.`}
	side={drawerSide}
	size="md"
>
	<div class="space-y-4">
		<p class="text-sm text-muted-foreground">
			Use <code class="font-mono text-foreground">SlideOverDrawer</code> for detail inspectors, filters,
			or quick editing forms without navigating away from the current view.
		</p>
		<div class="rounded-xl border border-border bg-surface-subtle/50 p-4 space-y-2">
			<p class="text-xs font-semibold text-foreground">Current Props</p>
			<div class="flex items-center justify-between text-xs">
				<span class="text-muted-foreground">side</span>
				<Badge variant="violet" class="font-mono">{drawerSide}</Badge>
			</div>
			<div class="flex items-center justify-between text-xs">
				<span class="text-muted-foreground">size</span>
				<Badge variant="default" class="font-mono">md</Badge>
			</div>
		</div>
	</div>

	{#snippet footer()}
		<div class="flex justify-end">
			<Button variant="primary" size="sm" onclick={() => (drawerOpen = false)}>Done</Button>
		</div>
	{/snippet}
</SlideOverDrawer>
