<script lang="ts" module>
	export type RegisterVariant = 'centered' | 'split';
	export type RegisterSocialProvider = 'github' | 'google';
	export type RegisterPayload = {
		name: string;
		email: string;
		password: string;
		acceptTerms: boolean;
	};
</script>

<script lang="ts">
	import { CircleAlert, Eye, EyeOff, LoaderCircle, Lock, Mail, User } from 'lucide-svelte';
	import WeeBrand from '#lib/components/layout/WeeBrand.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Checkbox from '#lib/components/ui/Checkbox.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import Separator from '#lib/components/ui/Separator.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		variant?: RegisterVariant;
		title?: string;
		subtitle?: string;
		brandTitle?: string;
		brandDescription?: string;
		loginHref?: string;
		onLogin?: () => void;
		termsHref?: string;
		onTermsClick?: () => void;
		showSocial?: boolean;
		onSocial?: (provider: RegisterSocialProvider) => void;
		loading?: boolean;
		error?: string;
		acceptTerms?: boolean;
		onSubmit?: (payload: RegisterPayload) => void | Promise<void>;
		class?: string;
	};

	let {
		variant = 'centered',
		title = 'Create an account',
		subtitle = 'Start building calm dashboards in minutes.',
		brandTitle = 'Ship calm dashboards faster.',
		brandDescription = 'Playful Minimalism primitives built with Svelte 5 runes, Bits UI, and Tailwind CSS v4.',
		loginHref = '#',
		onLogin,
		termsHref = '#',
		onTermsClick,
		showSocial = true,
		onSocial,
		loading = false,
		error,
		acceptTerms = $bindable(false),
		onSubmit,
		class: className = ''
	}: Props = $props();

	const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let showPassword = $state(false);
	let showConfirmPassword = $state(false);

	let nameError = $state<string | undefined>();
	let emailError = $state<string | undefined>();
	let passwordError = $state<string | undefined>();
	let confirmError = $state<string | undefined>();
	let termsError = $state<string | undefined>();
	let submitting = $state(false);

	const isBusy = $derived(loading || submitting);

	async function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (isBusy) return;

		const trimmedName = name.trim();
		const trimmedEmail = email.trim();

		const nextNameError = !trimmedName ? 'Full name is required.' : undefined;
		const nextEmailError = !trimmedEmail
			? 'Email is required.'
			: !EMAIL_PATTERN.test(trimmedEmail)
				? 'Enter a valid email address.'
				: undefined;
		const nextPasswordError = !password
			? 'Password is required.'
			: password.length < 8
				? 'Password must be at least 8 characters.'
				: undefined;
		const nextConfirmError = !confirmPassword
			? 'Please confirm your password.'
			: confirmPassword !== password
				? 'Passwords do not match.'
				: undefined;
		const nextTermsError = !acceptTerms ? 'You must accept the terms to continue.' : undefined;

		nameError = nextNameError;
		emailError = nextEmailError;
		passwordError = nextPasswordError;
		confirmError = nextConfirmError;
		termsError = nextTermsError;

		if (
			nextNameError ||
			nextEmailError ||
			nextPasswordError ||
			nextConfirmError ||
			nextTermsError
		) {
			return;
		}

		if (!onSubmit) return;

		submitting = true;
		try {
			await onSubmit({
				name: trimmedName,
				email: trimmedEmail,
				password,
				acceptTerms
			});
		} finally {
			submitting = false;
		}
	}
</script>

{#snippet formPanel()}
	<div class="flex flex-col justify-center">
		{#if variant === 'centered'}
			<div class="mb-5">
				<WeeBrand edition="lite" />
			</div>
		{/if}

		<div>
			<h2 class="text-xl font-bold tracking-tight text-foreground">{title}</h2>
			{#if subtitle}
				<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
			{/if}
		</div>

		{#if showSocial}
			<div class="mt-6 grid grid-cols-2 gap-2.5">
				<Button
					type="button"
					variant="outline"
					size="md"
					disabled={isBusy}
					onclick={() => onSocial?.('github')}
					class="w-full"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path
							d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
						/>
					</svg>
					<span>GitHub</span>
				</Button>
				<Button
					type="button"
					variant="outline"
					size="md"
					disabled={isBusy}
					onclick={() => onSocial?.('google')}
					class="w-full"
				>
					<svg class="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
						<path
							fill="#4285F4"
							d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
						/>
						<path
							fill="#34A853"
							d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
						/>
						<path
							fill="#FBBC05"
							d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
						/>
						<path
							fill="#EA4335"
							d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
						/>
					</svg>
					<span>Google</span>
				</Button>
			</div>

			<Separator label="or continue with email" class="mt-5" />
		{/if}

		<form class={cn('space-y-4', showSocial ? 'mt-5' : 'mt-6')} onsubmit={handleSubmit} novalidate>
			{#if error}
				<div
					role="alert"
					class="flex items-start gap-2.5 rounded-lg border border-pop-coral/30 bg-pop-coral/10 px-3.5 py-2.5 text-xs text-pop-coral"
				>
					<CircleAlert class="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
					<p class="leading-relaxed font-medium">{error}</p>
				</div>
			{/if}

			<Field label="Full name" required error={nameError} disabled={isBusy}>
				{#snippet children(field)}
					<Input
						id={field.id}
						type="text"
						autocomplete="name"
						placeholder="Ada Lovelace"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={name}
						oninput={() => {
							nameError = undefined;
						}}
					>
						{#snippet leading()}
							<User class="h-4 w-4" aria-hidden="true" />
						{/snippet}
					</Input>
				{/snippet}
			</Field>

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
				{#snippet children(field)}
					<Input
						id={field.id}
						type={showPassword ? 'text' : 'password'}
						autocomplete="new-password"
						placeholder="At least 8 characters"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={password}
						oninput={() => {
							passwordError = undefined;
							if (confirmError && confirmPassword === password) {
								confirmError = undefined;
							}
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

			<Field label="Confirm password" required error={confirmError} disabled={isBusy}>
				{#snippet children(field)}
					<Input
						id={field.id}
						type={showConfirmPassword ? 'text' : 'password'}
						autocomplete="new-password"
						placeholder="Repeat your password"
						aria-describedby={field.describedBy}
						aria-invalid={field.invalid || undefined}
						disabled={field.disabled}
						bind:value={confirmPassword}
						oninput={() => {
							confirmError = undefined;
						}}
					>
						{#snippet leading()}
							<Lock class="h-4 w-4" aria-hidden="true" />
						{/snippet}
						{#snippet trailing()}
							<button
								type="button"
								onclick={() => (showConfirmPassword = !showConfirmPassword)}
								disabled={field.disabled}
								aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
								aria-pressed={showConfirmPassword}
								class="-mr-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-all duration-150 hover:bg-surface-subtle hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none active:scale-[0.95] disabled:pointer-events-none disabled:opacity-50"
							>
								{#if showConfirmPassword}
									<EyeOff class="h-4 w-4" aria-hidden="true" />
								{:else}
									<Eye class="h-4 w-4" aria-hidden="true" />
								{/if}
							</button>
						{/snippet}
					</Input>
				{/snippet}
			</Field>

			<div class="space-y-1 pt-0.5">
				<Checkbox
					disabled={isBusy}
					aria-invalid={Boolean(termsError) || undefined}
					bind:checked={acceptTerms}
					onCheckedChange={(checked) => {
						if (checked) termsError = undefined;
					}}
				>
					<span class="text-xs leading-5 font-normal text-muted-foreground">
						I agree to the
						<a
							href={termsHref}
							onclick={(e) => {
								if (termsHref === '#' || onTermsClick) {
									e.preventDefault();
									onTermsClick?.();
								}
							}}
							class="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary"
						>
							Terms of Service
						</a>
						and Privacy Policy.
					</span>
				</Checkbox>
				{#if termsError}
					<p role="alert" class="text-xs font-medium text-pop-coral">{termsError}</p>
				{/if}
			</div>

			<Button type="submit" variant="primary" size="lg" disabled={isBusy} class="mt-2 w-full">
				{#if isBusy}
					<LoaderCircle
						class="h-4 w-4 animate-spin motion-reduce:animate-none"
						aria-hidden="true"
					/>
					<span>Creating account...</span>
				{:else}
					<span>Create account</span>
				{/if}
			</Button>
		</form>

		<p class="mt-5 text-center text-xs text-muted-foreground">
			Already have an account?
			<a
				href={loginHref}
				onclick={(e) => {
					if (loginHref === '#' || onLogin) {
						e.preventDefault();
						onLogin?.();
					}
				}}
				class="font-semibold text-primary underline-offset-4 transition-colors hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
			>
				Sign in
			</a>
		</p>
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
					<div>
						<WeeBrand edition="lite" />
					</div>

					<h3 class="mt-8 text-xl font-bold tracking-tight text-foreground sm:text-2xl">
						{brandTitle}
					</h3>
					<p class="mt-2.5 text-sm leading-relaxed text-muted-foreground">
						{brandDescription}
					</p>

					<div class="mt-6 rounded-xl border border-border bg-surface p-4">
						<div class="flex items-center justify-between gap-2">
							<span class="text-xs font-medium text-muted-foreground">Starter workspace</span>
							<span
								class="inline-flex items-center gap-1.5 rounded-full border border-pop-mint/25 bg-pop-mint/12 px-2 py-0.5 text-[11px] font-medium text-pop-mint"
							>
								<span class="h-1.5 w-1.5 rounded-full bg-pop-mint" aria-hidden="true"></span>
								Ready in 60s
							</span>
						</div>

						<div class="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
							<div>
								<p class="text-[11px] text-muted-foreground">Included blocks</p>
								<p class="mt-0.5 font-mono text-lg font-semibold text-foreground tabular-nums">
									50+
								</p>
							</div>
							<div>
								<p class="text-[11px] text-muted-foreground">Bundle size</p>
								<p class="mt-0.5 font-mono text-lg font-semibold text-pop-mint tabular-nums">
									0 kB lock-in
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
