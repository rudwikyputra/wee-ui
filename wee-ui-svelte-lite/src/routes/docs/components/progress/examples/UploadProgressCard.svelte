<script lang="ts">
	import { FileText } from 'lucide-svelte';
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Progress from '#lib/components/ui/Progress.svelte';

	let progress = $state(64);
	let active = $state(false);

	const done = $derived(progress >= 100);

	$effect(() => {
		if (!active || done) return;
		const timer = setInterval(() => {
			progress = Math.min(100, progress + 8);
			if (progress >= 100) active = false;
		}, 250);
		return () => clearInterval(timer);
	});

	function toggle() {
		if (done) {
			progress = 0;
			active = true;
			return;
		}
		active = !active;
	}

	function reset() {
		active = false;
		progress = 0;
	}
</script>

<Card class="w-full max-w-md space-y-4">
	<div class="flex items-start justify-between gap-3">
		<div class="flex min-w-0 items-center gap-3">
			<div
				class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-muted-foreground"
			>
				<FileText class="h-4 w-4" />
			</div>
			<div class="min-w-0">
				<p class="truncate text-sm font-semibold text-foreground">q4-revenue-report.pdf</p>
				<p class="font-mono text-xs text-muted-foreground tabular-nums">
					{((progress / 100) * 14.2).toFixed(1)} / 14.2 MB
				</p>
			</div>
		</div>
		{#if done}
			<Badge variant="mint" dot>Uploaded</Badge>
		{:else if active}
			<Badge variant="sky" dot>Uploading</Badge>
		{:else if progress > 0}
			<Badge variant="amber" dot>Paused</Badge>
		{:else}
			<Badge variant="default" dot>Idle</Badge>
		{/if}
	</div>

	<Progress
		value={progress}
		color={done ? 'mint' : 'primary'}
		size="sm"
		label={done
			? 'Transfer complete'
			: active
				? 'Uploading to bucket...'
				: progress > 0
					? 'Upload paused'
					: 'Ready to upload'}
		showValue
	/>

	<div class="flex items-center justify-end gap-2">
		<Button variant="ghost" size="sm" onclick={reset} disabled={progress === 0 && !active}>
			Reset
		</Button>
		<Button variant={done ? 'outline' : 'primary'} size="sm" onclick={toggle}>
			{#if done}
				Upload again
			{:else if active}
				Pause
			{:else if progress > 0}
				Resume
			{:else}
				Start upload
			{/if}
		</Button>
	</div>
</Card>
