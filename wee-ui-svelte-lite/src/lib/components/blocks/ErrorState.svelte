<script lang="ts" module>
	export type ErrorStateVariant = 'contained' | 'full';
	export type ErrorCode = '404' | '403' | '500' | (string & {});

	export type ErrorAction = {
		label: string;
		href?: string;
		onClick?: () => void;
	};
</script>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import { CircleAlert, Compass, ServerCrash, ShieldAlert } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		code?: ErrorCode;
		title?: string;
		description?: string;
		variant?: ErrorStateVariant;
		primaryAction?: ErrorAction | Snippet;
		secondaryAction?: ErrorAction | Snippet;
		class?: string;
	};

	const defaultsByCode: Record<string, { title: string; description: string }> = {
		'404': {
			title: 'Page not found',
			description: "The page you're looking for doesn't exist or has been moved."
		},
		'403': {
			title: 'Access denied',
			description:
				"You don't have permission to view this resource. Contact your workspace admin if this looks wrong."
		},
		'500': {
			title: 'Something went wrong',
			description: 'An unexpected server error occurred. Please try again in a moment.'
		}
	};

	let {
		code = '404',
		title,
		description,
		variant = 'contained',
		primaryAction,
		secondaryAction,
		class: className = ''
	}: Props = $props();

	const resolvedTitle = $derived(title ?? defaultsByCode[code]?.title ?? 'Unexpected error');
	const resolvedDescription = $derived(
		description ??
			defaultsByCode[code]?.description ??
			'Something interrupted this request. Try refreshing or heading back.'
	);

	const toneClasses = $derived.by(() => {
		if (code === '404') {
			return {
				badge: 'border-pop-amber/25 bg-pop-amber/12 text-pop-amber',
				iconWrap: 'border-pop-amber/25 bg-pop-amber/10 text-pop-amber',
				glow: 'bg-pop-amber/10'
			};
		}
		if (code === '403' || code === '500') {
			return {
				badge: 'border-pop-coral/25 bg-pop-coral/12 text-pop-coral',
				iconWrap: 'border-pop-coral/25 bg-pop-coral/10 text-pop-coral',
				glow: 'bg-pop-coral/10'
			};
		}
		return {
			badge: 'border-primary/25 bg-primary/12 text-primary',
			iconWrap: 'border-primary/25 bg-primary/10 text-primary',
			glow: 'bg-primary/10'
		};
	});

	function isSnippet(action: ErrorAction | Snippet): action is Snippet {
		return typeof action === 'function';
	}
</script>

<div
	role="region"
	aria-label={`${code} ${resolvedTitle}`}
	class={cn(
		'relative flex flex-col items-center justify-center overflow-hidden text-center',
		variant === 'full'
			? 'min-h-[65vh] w-full px-6 py-16'
			: 'rounded-xl border border-dashed border-border bg-surface-subtle/40 px-6 py-12',
		className
	)}
>
	<div
		class={cn(
			'pointer-events-none absolute -top-20 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full blur-3xl',
			toneClasses.glow
		)}
		aria-hidden="true"
	></div>

	<div class="relative flex flex-col items-center">
		<div
			class={cn(
				'mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border',
				toneClasses.iconWrap
			)}
			aria-hidden="true"
		>
			{#if code === '404'}
				<Compass class="h-5 w-5" />
			{:else if code === '403'}
				<ShieldAlert class="h-5 w-5" />
			{:else if code === '500'}
				<ServerCrash class="h-5 w-5" />
			{:else}
				<CircleAlert class="h-5 w-5" />
			{/if}
		</div>

		<span
			class={cn(
				'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold tracking-wide tabular-nums',
				toneClasses.badge
			)}
		>
			{code}
		</span>

		<h2 class="mt-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
			{resolvedTitle}
		</h2>

		{#if resolvedDescription}
			<p class="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
				{resolvedDescription}
			</p>
		{/if}

		{#if primaryAction || secondaryAction}
			<div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
				{#if primaryAction}
					{#if isSnippet(primaryAction)}
						{@render primaryAction()}
					{:else if primaryAction.href}
						<Button variant="primary" size="md" href={primaryAction.href}>
							{primaryAction.label}
						</Button>
					{:else}
						<Button variant="primary" size="md" onclick={primaryAction.onClick}>
							{primaryAction.label}
						</Button>
					{/if}
				{/if}

				{#if secondaryAction}
					{#if isSnippet(secondaryAction)}
						{@render secondaryAction()}
					{:else if secondaryAction.href}
						<Button variant="outline" size="md" href={secondaryAction.href}>
							{secondaryAction.label}
						</Button>
					{:else}
						<Button variant="outline" size="md" onclick={secondaryAction.onClick}>
							{secondaryAction.label}
						</Button>
					{/if}
				{/if}
			</div>
		{/if}

		<div class="mt-8 flex items-center gap-1.5 opacity-75" aria-hidden="true">
			<span class="h-1.5 w-1.5 rounded-full bg-primary"></span>
			<span class="h-1.5 w-1.5 rounded-full bg-pop-mint"></span>
			<span class="h-1.5 w-1.5 rounded-full bg-pop-amber"></span>
			<span class="h-1.5 w-1.5 rounded-full bg-pop-coral"></span>
			<span class="h-1.5 w-1.5 rounded-full bg-pop-sky"></span>
		</div>
	</div>
</div>
