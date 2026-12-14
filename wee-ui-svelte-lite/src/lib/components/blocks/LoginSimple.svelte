<script lang="ts" module>
	export type LoginVariant = 'centered' | 'split';
	export type LoginPayload = {
		email: string;
		password: string;
		remember: boolean;
	};
</script>

<script lang="ts">
	import { CircleAlert, Eye, EyeOff, LoaderCircle, Lock, Mail, Sparkles } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Checkbox from '#lib/components/ui/Checkbox.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		variant?: LoginVariant;
		title?: string;
		subtitle?: string;
		brandTitle?: string;
		brandDescription?: string;
		forgotPasswordHref?: string;
		onForgotPassword?: () => void;
		loading?: boolean;
		error?: string;
		remember?: boolean;
		onSubmit?: (payload: LoginPayload) => void | Promise<void>;
		class?: string;
	};

	let {
		variant = 'centered',
		title = 'Welcome back',
		subtitle = 'Sign in to your Wee UI workspace to continue.',
		brandTitle = 'Ship calm dashboards faster.',
		brandDescription = 'Playful Minimalism primitives built with Svelte 5 runes, Bits UI, and Tailwind CSS v4.',
		forgotPasswordHref = '#',
		onForgotPassword,
		loading = false,
		error,
		remember = $bindable(false),
		onSubmit,
		class: className = ''
	}: Props = $props();

	const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let email = $state('');
	let password = $state('');
	let showPassword = $state(false);
	let emailError = $state<string | undefined>();
	let passwordError = $state<string | undefined>();
	let submitting = $state(false);

	const isBusy = $derived(loading || submitting);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (isBusy) return;

		const trimmedEmail = email.trim();
		const nextEmailError = !trimmedEmail
			? 'Email is required.'
			: !EMAIL_PATTERN.test(trimmedEmail)
				? 'Enter a valid email address.'
				: undefined;
		const nextPasswordError = !password.trim() ? 'Password is required.' : undefined;

		emailError = nextEmailError;
		passwordError = nextPasswordError;

		if (nextEmailError || nextPasswordError) {
			return;
		}

		if (!onSubmit) return;

		submitting = true;
		try {
			await onSubmit({
				email: trimmedEmail,
				password,
				remember
			});
		} finally {
			submitting = false;
		}
	}
</script>

{#snippet formPanel()}
	<div class="flex flex-col justify-center">
		{#if variant === 'centered'}
			<div class="mb-5 flex items-center gap-2.5">
				<span
					class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"
				>
					<Sparkles class="h-4 w-4" aria-hidden="true" />
				</span>
				<div class="flex items-center gap-2">
					<span class="text-sm font-bold tracking-tight text-foreground">Wee UI</span>
					<span
						class="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase"
					>
						Lite
					</span>
				</div>
			</div>
		{/if}

		<div>
			<h2 class="text-xl font-bold tracking-tight text-foreground">{title}</h2>
			{#if subtitle}
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
			{/if}
		</div>

		<form class="mt-6 space-y-4" onsubmit={handleSubmit} novalidate>
			{#if error}
				<div
					role="alert"
					class="flex items-start gap-2.5 rounded-lg border border-pop-coral/30 bg-pop-coral/10 px-3.5 py-2.5 text-xs text-pop-coral"
				>
					<CircleAlert class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
					<p class="leading-relaxed font-medium">{error}</p>
				</div>
			{/if}

			<Field label="Email" required error={emailError} disabled={isBusy}>
				{#snippet children(field)}
					<Input
						id={field.id}
						type="email"
						inputmode="email"
						autocomplete="email"
						placeholder="you@workspace.dev"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={email}
						oninput={() => {
							emailError = undefined;
						}}
					>
						{#snippet leading()}
							<Mail class="h-4 w-4" aria-hidden="true" />
						{/snippet}
					</Input>
				{/snippet}
			</Field>

			<Field label="Password" required error={passwordError} disabled={isBusy}>
				{#snippet labelExtra()}
					<a
						href={forgotPasswordHref}
						onclick={(e) => {
							if (forgotPasswordHref === '#' || onForgotPassword) {
								e.preventDefault();
								onForgotPassword?.();
							}
						}}
						class="text-xs font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
					>
						Forgot password?
					</a>
				{/snippet}
				{#snippet children(field)}
					<Input
						id={field.id}
						type={showPassword ? 'text' : 'password'}
						autocomplete="current-password"
						placeholder="Enter your password"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={password}
						oninput={() => {
							passwordError = undefined;
						}}
					>
						{#snippet leading()}
							<Lock class="h-4 w-4" aria-hidden="true" />
						{/snippet}
						{#snippet trailing()}
							<button
								type="button"
								onclick={() => (showPassword = !showPassword)}
								disabled={field.disabled}
								aria-label={showPassword ? 'Hide password' : 'Show password'}
								aria-pressed={showPassword}
								class="-mr-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-50"
							>
								{#if showPassword}
									<EyeOff class="h-4 w-4" aria-hidden="true" />
								{:else}
									<Eye class="h-4 w-4" aria-hidden="true" />
								{/if}
							</button>
						{/snippet}
					</Input>
				{/snippet}
			</Field>

			<div class="pt-0.5">
				<Checkbox label="Remember me" disabled={isBusy} bind:checked={remember} />
			</div>

			<Button type="submit" variant="primary" size="lg" disabled={isBusy} class="mt-2 w-full">
				{#if isBusy}
					<LoaderCircle
						class="h-4 w-4 animate-spin motion-reduce:animate-none"
						aria-hidden="true"
					/>
					<span>Signing in...</span>
				{:else}
					<span>Sign in</span>
				{/if}
			</Button>
		</form>
	</div>
{/snippet}

{#if variant === 'split'}
	<Card padding="none" class={cn('mx-auto w-full max-w-4xl overflow-hidden', className)}>
		<div class="grid md:grid-cols-2">
			<div
				class="relative order-2 flex flex-col justify-between overflow-hidden border-t border-border bg-surface-subtle/70 p-6 sm:p-8 md:order-1 md:border-t-0 md:border-r lg:p-10"
			>
				<div
					class="pointer-events-none absolute -top-16 -left-16 h-48 w-48 rounded-full bg-primary/10 blur-3xl"
					aria-hidden="true"
				></div>
				<div
					class="pointer-events-none absolute -right-14 -bottom-14 h-44 w-44 rounded-full bg-pop-mint/10 blur-3xl"
					aria-hidden="true"
				></div>

				<div class="relative">
					<div class="flex items-center gap-2.5">
						<span
							class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
						>
							<Sparkles class="h-4 w-4" aria-hidden="true" />
						</span>
						<span class="text-sm font-bold tracking-tight text-foreground">Wee UI</span>
						<span
							class="rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-primary uppercase"
						>
							Lite
						</span>
					</div>

					<h3 class="mt-8 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
						{brandTitle}
					</h3>
					<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
						{brandDescription}
					</p>

					<div class="mt-6 rounded-xl border border-border bg-surface p-4">
						<div class="flex items-center justify-between gap-2">
							<span class="text-xs font-medium text-muted-foreground">Workspace snapshot</span>
							<span
								class="inline-flex items-center gap-1.5 rounded-full border border-pop-mint/25 bg-pop-mint/12 px-2 py-0.5 text-[11px] font-medium text-pop-mint"
							>
								<span class="h-1.5 w-1.5 rounded-full bg-pop-mint" aria-hidden="true"></span>
								Healthy
							</span>
						</div>

						<div class="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
							<div>
								<p class="text-[11px] text-muted-foreground">Active teams</p>
								<p class="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
									1,284
								</p>
							</div>
							<div>
								<p class="text-[11px] text-muted-foreground">Uptime SLA</p>
								<p class="mt-0.5 font-mono text-lg font-semibold text-pop-mint tabular-nums">
									99.98%
								</p>
							</div>
						</div>

						<div class="mt-3.5 flex items-center gap-1.5" aria-hidden="true">
							<span class="h-1.5 flex-[3] rounded-full bg-primary"></span>
							<span class="h-1.5 flex-[2] rounded-full bg-pop-mint"></span>
							<span class="h-1.5 flex-1 rounded-full bg-pop-amber"></span>
							<span class="h-1.5 flex-1 rounded-full bg-pop-sky"></span>
						</div>
					</div>
				</div>

				<div
					class="relative mt-8 flex items-center justify-between gap-3 border-t border-border/80 pt-4 text-xs text-muted-foreground"
				>
					<span>Tiny footprint, big personality</span>
					<div class="flex items-center gap-1.5" aria-hidden="true">
						<span class="h-2 w-2 rounded-full bg-primary"></span>
						<span class="h-2 w-2 rounded-full bg-pop-mint"></span>
						<span class="h-2 w-2 rounded-full bg-pop-amber"></span>
						<span class="h-2 w-2 rounded-full bg-pop-coral"></span>
						<span class="h-2 w-2 rounded-full bg-pop-sky"></span>
					</div>
				</div>
			</div>

			<div class="order-1 p-6 sm:p-8 md:order-2 lg:p-10">
				{@render formPanel()}
			</div>
		</div>
	</Card>
{:else}
	<Card padding="none" class={cn('mx-auto w-full max-w-md p-6 sm:p-8', className)}>
		{@render formPanel()}
	</Card>
{/if}
