<script lang="ts">
	import RadioGroup, { type RadioGroupItem } from '#lib/components/ui/RadioGroup.svelte';

	const windows: (RadioGroupItem & { price: string })[] = [
		{
			value: 'monthly',
			label: 'Monthly billing',
			description: 'Pay month to month.',
			price: '$24/mo'
		},
		{
			value: 'annual',
			label: 'Annual billing',
			description: 'Save 20% with yearly billing.',
			price: '$19/mo'
		}
	];

	let billing = $state('annual');
</script>

<RadioGroup
	items={windows}
	bind:value={billing}
	variant="card"
	aria-label="Billing interval"
	class="max-w-md"
>
	{#snippet item(option, checked)}
		{@const row = option as RadioGroupItem & { price: string }}
		<span class="flex w-full items-center justify-between gap-3">
			<span class="flex items-start gap-3">
				<span
					class="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border {checked
						? 'border-primary'
						: 'border-border'}"
					aria-hidden="true"
				>
					{#if checked}
						<span class="h-2 w-2 rounded-full bg-primary"></span>
					{/if}
				</span>
				<span>
					<span class="block text-sm font-medium text-foreground">{row.label}</span>
					{#if row.description}
						<span class="mt-0.5 block text-xs text-muted-foreground">{row.description}</span>
					{/if}
				</span>
			</span>
			<span class="font-mono text-sm font-semibold text-foreground tabular-nums">
				{row.price}
			</span>
		</span>
	{/snippet}
</RadioGroup>
