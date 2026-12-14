<script lang="ts">
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Switch from '#lib/components/ui/Switch.svelte';

	let productUpdates = $state(true);
	let weeklyDigest = $state(false);
	let securityAlerts = $state(true);
	let saved = $state(false);

	function save(event: SubmitEvent) {
		event.preventDefault();
		saved = true;
	}

	function reset() {
		productUpdates = true;
		weeklyDigest = false;
		securityAlerts = true;
		saved = false;
	}
</script>

<Card class="w-full max-w-md">
	<form onsubmit={save} class="space-y-5">
		<div>
			<h3 class="text-sm font-semibold text-foreground">Notification preferences</h3>
			<p class="mt-1 text-xs text-muted-foreground">
				Choose which updates you want to receive for your workspace.
			</p>
		</div>

		<div class="divide-y divide-border border-y border-border">
			<div class="flex items-start justify-between gap-4 py-3">
				<div>
					<label for="pref-updates" class="cursor-pointer text-sm font-medium text-foreground">
						Product updates
					</label>
					<p id="pref-updates-desc" class="mt-0.5 text-xs text-muted-foreground">
						Release notes and new component announcements.
					</p>
				</div>
				<Switch
					id="pref-updates"
					name="productUpdates"
					bind:checked={productUpdates}
					aria-describedby="pref-updates-desc"
					onCheckedChange={() => (saved = false)}
				/>
			</div>

			<div class="flex items-start justify-between gap-4 py-3">
				<div>
					<label for="pref-digest" class="cursor-pointer text-sm font-medium text-foreground">
						Weekly digest
					</label>
					<p id="pref-digest-desc" class="mt-0.5 text-xs text-muted-foreground">
						Summary of workspace activity sent every Monday.
					</p>
				</div>
				<Switch
					id="pref-digest"
					name="weeklyDigest"
					bind:checked={weeklyDigest}
					aria-describedby="pref-digest-desc"
					onCheckedChange={() => (saved = false)}
				/>
			</div>

			<div class="flex items-start justify-between gap-4 py-3">
				<div>
					<label for="pref-security" class="cursor-pointer text-sm font-medium text-foreground">
						Security alerts
					</label>
					<p id="pref-security-desc" class="mt-0.5 text-xs text-muted-foreground">
						Critical warnings about API keys and sign-ins.
					</p>
				</div>
				<Switch
					id="pref-security"
					name="securityAlerts"
					bind:checked={securityAlerts}
					aria-describedby="pref-security-desc"
					onCheckedChange={() => (saved = false)}
				/>
			</div>
		</div>

		<div class="flex items-center justify-between gap-3">
			<p class="text-xs text-pop-mint" aria-live="polite">
				{saved ? 'Preferences saved.' : ''}
			</p>
			<div class="flex items-center gap-2">
				<Button variant="ghost" size="sm" onclick={reset}>Reset</Button>
				<Button type="submit" size="sm">Save preferences</Button>
			</div>
		</div>
	</form>
</Card>
