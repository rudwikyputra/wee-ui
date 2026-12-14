<script lang="ts">
	import { resolve } from '$app/paths';
	import { ArrowLeft, CircleCheck, X } from 'lucide-svelte';
	import LoginSimple, {
		type LoginPayload,
		type LoginVariant
	} from '#lib/components/blocks/LoginSimple.svelte';
	import ThemeSwitcher from '#lib/components/layout/ThemeSwitcher.svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type PreviewState = 'default' | 'error' | 'loading';

	const variantOptions: { value: LoginVariant; label: string }[] = [
		{ value: 'centered', label: 'Centered' },
		{ value: 'split', label: 'Split' }
	];

	const stateOptions: { value: PreviewState; label: string }[] = [
		{ value: 'default', label: 'Default' },
		{ value: 'error', label: 'Error state' },
		{ value: 'loading', label: 'Loading state' }
	];

	let variant = $state<LoginVariant>('centered');
	let previewState = $state<PreviewState>('default');
	let demoSubmitting = $state(false);
	let lastSubmission = $state<LoginPayload | null>(null);
	let demoTimer: ReturnType<typeof setTimeout> | undefined;

	const isLoading = $derived(previewState === 'loading' || demoSubmitting);
	const formError = $derived(
		previewState === 'error'
			? 'Invalid email or password. Please verify your credentials and try again.'
			: undefined
	);

	function selectVariant(next: LoginVariant) {
		variant = next;
	}

	function selectState(next: PreviewState) {
		if (demoTimer) {
			clearTimeout(demoTimer);
			demoTimer = undefined;
		}
		demoSubmitting = false;
		previewState = next;
		lastSubmission = null;
	}

	function handleLoginSubmit(payload: LoginPayload) {
		if (demoTimer) {
			clearTimeout(demoTimer);
		}
		demoSubmitting = true;
		lastSubmission = null;
		if (previewState === 'error') {
			previewState = 'default';
		}

		return new Promise<void>((done) => {
			demoTimer = setTimeout(() => {
				demoSubmitting = false;
				lastSubmission = payload;
				demoTimer = undefined;
				done();
			}, 600);
		});
	}

	$effect(() => {
		return () => {
			if (demoTimer) {
				clearTimeout(demoTimer);
			}
		};
	});
</script>

<svelte:head>
	<title>Sign in — Wee UI</title>
</svelte:head>

<div class="flex min-h-screen flex-col bg-background text-foreground">
	<header class="sticky top-0 z-20 border-b border-border bg-surface/85 backdrop-blur-md">
		<div class="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
			<div class="flex min-w-0 items-center gap-3">
				<a
					href={resolve('/docs')}
					class="inline-flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.98]"
				>
					<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
					<span>Back to docs</span>
				</a>

				<span class="hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true"></span>

				<div class="hidden items-center gap-2 sm:flex">
					<span class="text-xs font-semibold tracking-tight text-foreground">LoginSimple</span>
					<Badge variant="violet" class="px-2 py-0 text-[10px]">Auth block</Badge>
				</div>
			</div>

			<ThemeSwitcher />
		</div>
	</header>

	<main class="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
		<h1 class="sr-only">LoginSimple block preview</h1>

		<div class="mb-6 flex w-full max-w-4xl flex-wrap items-center justify-center gap-3">
			<div
				class="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface p-1"
				role="group"
				aria-label="Login variant"
			>
				<span
					class="px-2.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
				>
					Variant
				</span>
				{#each variantOptions as option (option.value)}
					{@const active = variant === option.value}
					<button
						type="button"
						onclick={() => selectVariant(option.value)}
						aria-pressed={active}
						class={cn(
							'cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
							active
								? 'bg-primary text-primary-foreground'
								: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
						)}
					>
						{option.label}
					</button>
				{/each}
			</div>

			<div
				class="inline-flex flex-wrap items-center gap-1 rounded-xl border border-border bg-surface p-1"
				role="group"
				aria-label="Login state"
			>
				<span
					class="px-2.5 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
				>
					State
				</span>
				{#each stateOptions as option (option.value)}
					{@const active = previewState === option.value}
					<button
						type="button"
						onclick={() => selectState(option.value)}
						aria-pressed={active}
						class={cn(
							'cursor-pointer rounded-lg px-3 py-1 text-xs font-medium transition-all duration-150 active:scale-[0.98]',
							active
								? 'bg-primary text-primary-foreground'
								: 'text-muted-foreground hover:bg-surface-subtle hover:text-foreground'
						)}
					>
						{option.label}
					</button>
				{/each}
			</div>
		</div>

		<LoginSimple {variant} loading={isLoading} error={formError} onSubmit={handleLoginSubmit} />

		{#if lastSubmission}
			<div
				role="status"
				class={cn(
					'mt-4 w-full rounded-xl border border-pop-mint/30 bg-pop-mint/10 px-4 py-3 text-xs text-foreground',
					variant === 'split' ? 'max-w-4xl' : 'max-w-md'
				)}
			>
				<div class="flex items-start justify-between gap-3">
					<div class="flex min-w-0 items-start gap-2.5">
						<CircleCheck class="mt-0.5 h-4 w-4 shrink-0 text-pop-mint" aria-hidden="true" />
						<div class="min-w-0 space-y-1">
							<p class="font-semibold text-foreground">Demo sign-in captured (client-side only)</p>
							<div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-muted-foreground">
								<span>
									Email:
									<span class="font-mono font-medium text-foreground">
										{lastSubmission.email}
									</span>
								</span>
								<span>
									Password:
									<span class="font-mono font-medium text-foreground tabular-nums">
										{lastSubmission.password.length} chars
									</span>
								</span>
								<span>
									Remember:
									<span class="font-mono font-medium text-foreground">
										{lastSubmission.remember ? 'true' : 'false'}
									</span>
								</span>
							</div>
						</div>
					</div>

					<button
						type="button"
						onclick={() => (lastSubmission = null)}
						aria-label="Dismiss demo submission notice"
						class="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-subtle hover:text-foreground"
					>
						<X class="h-3.5 w-3.5" aria-hidden="true" />
					</button>
				</div>
			</div>
		{/if}
	</main>
</div>
