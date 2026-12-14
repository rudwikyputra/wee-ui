<script lang="ts">
	import { RotateCw, ShieldCheck } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import InputOTP from '#lib/components/ui/InputOTP.svelte';

	const DEMO_CODE = '246810';

	let code = $state('');
	let error = $state<string | undefined>();
	let verifying = $state(false);
	let verified = $state(false);
	let resendCooldown = $state(0);
	let statusMessage = $state<string | undefined>();

	let verifyTimer: ReturnType<typeof setTimeout> | undefined;

	function clearVerifyTimer() {
		if (verifyTimer !== undefined) {
			clearTimeout(verifyTimer);
			verifyTimer = undefined;
		}
	}

	$effect(() => {
		return () => {
			clearVerifyTimer();
		};
	});

	$effect(() => {
		if (resendCooldown <= 0) return;
		const timer = setInterval(() => {
			resendCooldown = Math.max(0, resendCooldown - 1);
		}, 1000);
		return () => clearInterval(timer);
	});

	function verifyCode(submittedCode = code) {
		if (verifying || verified) return;

		if (submittedCode.length < 6) {
			error = 'Enter all 6 digits to verify.';
			statusMessage = undefined;
			return;
		}

		clearVerifyTimer();
		verifying = true;
		error = undefined;
		statusMessage = undefined;

		verifyTimer = setTimeout(() => {
			verifyTimer = undefined;
			verifying = false;

			if (submittedCode === DEMO_CODE) {
				verified = true;
				statusMessage = 'Device trusted. Redirecting to your workspace...';
			} else {
				error = `Invalid verification code. Try ${DEMO_CODE} for this demo.`;
			}
		}, 400);
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		verifyCode();
	}

	function handleResend() {
		if (resendCooldown > 0 || verifying || verified) return;
		clearVerifyTimer();
		code = '';
		error = undefined;
		resendCooldown = 30;
		statusMessage = 'A fresh 6-digit code was sent to alex@company.com.';
	}

	function handleReset() {
		clearVerifyTimer();
		code = '';
		error = undefined;
		verifying = false;
		verified = false;
		resendCooldown = 0;
		statusMessage = undefined;
	}
</script>

<Card class="w-full max-w-md">
	<form class="space-y-4" onsubmit={handleSubmit} novalidate>
		<div class="flex items-start justify-between gap-3">
			<div>
				<h3 class="text-sm font-semibold text-foreground">Two-factor verification</h3>
				<p class="mt-0.5 text-xs text-muted-foreground">
					Enter the 6-digit code from your authenticator app (demo:
					<span class="font-mono font-medium text-foreground tabular-nums">{DEMO_CODE}</span>).
				</p>
			</div>
			<Badge variant={verified ? 'mint' : 'violet'} dot class="shrink-0 whitespace-nowrap">
				{verified ? 'Verified' : '2FA required'}
			</Badge>
		</div>

		<InputOTP
			label="Security code"
			name="otp"
			groups={[3, 3]}
			bind:value={code}
			{error}
			disabled={verifying || verified}
			onComplete={(completed) => verifyCode(completed)}
			onValueChange={() => {
				if (error) error = undefined;
				if (!verified) statusMessage = undefined;
			}}
		/>

		{#if statusMessage}
			<p
				class={verified
					? 'flex items-center gap-1.5 text-xs font-medium text-pop-mint'
					: 'text-xs text-muted-foreground'}
			>
				{#if verified}
					<ShieldCheck class="h-3.5 w-3.5 shrink-0" />
				{/if}
				<span>{statusMessage}</span>
			</p>
		{/if}

		<div class="flex flex-wrap items-center justify-between gap-2 pt-1">
			{#if verified}
				<Button variant="outline" size="sm" onclick={handleReset}>Reset demo</Button>
			{:else}
				<Button
					variant="ghost"
					size="sm"
					disabled={resendCooldown > 0 || verifying}
					onclick={handleResend}
				>
					<RotateCw class="h-3.5 w-3.5" />
					{#if resendCooldown > 0}
						<span class="font-mono tabular-nums">Resend in {resendCooldown}s</span>
					{:else}
						Resend code
					{/if}
				</Button>
				<Button type="submit" size="sm" disabled={verifying}>
					{verifying ? 'Verifying...' : 'Verify code'}
				</Button>
			{/if}
		</div>
	</form>
</Card>
