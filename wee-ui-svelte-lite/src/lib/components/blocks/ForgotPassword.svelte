<script lang="ts" module>
	export type ForgotPasswordPayload = {
		email: string;
	};
</script>

<script lang="ts">
	import { ArrowLeft, CircleAlert, LoaderCircle, Mail, MailCheck } from 'lucide-svelte';
	import WeeBrand from '#lib/components/layout/WeeBrand.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Field from '#lib/components/ui/Field.svelte';
	import Input from '#lib/components/ui/Input.svelte';
	import { cn } from '#lib/utils/cn.js';

	type Props = {
		title?: string;
		subtitle?: string;
		successTitle?: string;
		successDescription?: string;
		loginHref?: string;
		onBackToLogin?: () => void;
		loading?: boolean;
		error?: string;
		sent?: boolean;
		onSubmit?: (payload: ForgotPasswordPayload) => void | Promise<void>;
		class?: string;
	};

	let {
		title = 'Forgot password?',
		subtitle = "Enter your email and we'll send you a link to reset your password.",
		successTitle = 'Check your inbox',
		successDescription = 'We sent a password reset link to your email address. Follow the link to choose a new password.',
		loginHref = '#',
		onBackToLogin,
		loading = false,
		error,
		sent = $bindable(false),
		onSubmit,
		class: className = ''
	}: Props = $props();

	const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	let email = $state('');
	let submittedEmail = $state('');
	let emailError = $state<string | undefined>();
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

		emailError = nextEmailError;
		if (nextEmailError) return;

		submittedEmail = trimmedEmail;

		if (!onSubmit) {
			sent = true;
			return;
		}

		submitting = true;
		try {
			await onSubmit({ email: trimmedEmail });
			sent = true;
		} finally {
			submitting = false;
		}
	}

	function handleReset() {
		sent = false;
		emailError = undefined;
	}
</script>

<Card padding="none" class={cn('mx-auto w-full max-w-md p-6 sm:p-8', className)}>
	<div class="flex flex-col justify-center">
		<div class="mb-5">
			<WeeBrand edition="lite" />
		</div>

		{#if sent}
			<div class="space-y-4">
				<div
					class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-pop-mint/25 bg-pop-mint/12 text-pop-mint"
					aria-hidden="true"
				>
					<MailCheck class="h-5 w-5" />
				</div>

				<div>
					<h2 class="text-xl font-bold tracking-tight text-foreground">{successTitle}</h2>
					<p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
						{successDescription}
					</p>
				</div>

				{#if submittedEmail}
					<div
						class="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-subtle/70 px-3.5 py-2.5 text-xs"
					>
						<span class="text-muted-foreground">Sent to</span>
						<span class="truncate font-mono font-medium text-foreground">{submittedEmail}</span>
					</div>
				{/if}

				<Button type="button" variant="outline" size="md" onclick={handleReset} class="w-full">
					Try another email
				</Button>
			</div>
		{:else}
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

				<Button type="submit" variant="primary" size="lg" disabled={isBusy} class="mt-2 w-full">
					{#if isBusy}
						<LoaderCircle
							class="h-4 w-4 animate-spin motion-reduce:animate-none"
							aria-hidden="true"
						/>
						<span>Sending reset link...</span>
					{:else}
						<span>Send reset link</span>
					{/if}
				</Button>
			</form>
		{/if}

		<div class="mt-6 flex justify-center border-t border-border/80 pt-4">
			<a
				href={loginHref}
				onclick={(e) => {
					if (loginHref === '#' || onBackToLogin) {
						e.preventDefault();
						onBackToLogin?.();
					}
				}}
				class="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
			>
				<ArrowLeft class="h-3.5 w-3.5" aria-hidden="true" />
				<span>Back to sign in</span>
			</a>
		</div>
	</div>
</Card>
