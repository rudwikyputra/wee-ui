<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
</script>

<Card class="w-full max-w-sm">
	<div class="flex items-start justify-between gap-3">
		<div>
			<h3 class="text-sm font-semibold text-foreground">Starter plan</h3>
			<p class="mt-1 text-xs text-muted-foreground">For side projects and small teams.</p>
		</div>
		<Badge variant="mint" dot>Active</Badge>
	</div>
	<p class="mt-4 text-2xl font-semibold tracking-tight">
		$12<span class="text-sm font-normal text-muted-foreground">/month</span>
	</p>
	<Button class="mt-4 w-full" variant="outline">Manage plan</Button>
</Card>
