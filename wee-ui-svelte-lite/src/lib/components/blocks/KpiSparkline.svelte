<script lang="ts" module>
	export type SparklinePoint = {
		label: string;
		value: number;
	};

	export type KpiAccent = 'violet' | 'mint' | 'amber' | 'coral' | 'sky';
</script>

<script lang="ts">
	import { TrendingUp, TrendingDown, Minus } from 'lucide-svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import Badge, { type BadgeVariant } from '#lib/components/ui/Badge.svelte';
	import Chart from '#lib/components/ui/Chart.svelte';
	import { cn } from '#lib/utils/cn.ts';

	type Props = {
		label: string;
		value: string;
		delta: string;
		trend?: 'up' | 'down' | 'neutral';
		accent?: KpiAccent;
		badgeVariant?: BadgeVariant;
		subtitle?: string;
		data: SparklinePoint[];
		class?: string;
	};

	let {
		label,
		value,
		delta,
		trend = 'up',
		accent = 'violet',
		badgeVariant,
		subtitle,
		data,
		class: className = ''
	}: Props = $props();

	const resolvedBadgeVariant = $derived<BadgeVariant>(
		badgeVariant ?? (trend === 'up' ? 'mint' : trend === 'down' ? 'coral' : 'default')
	);

	const yDomain = $derived.by<[number, number]>(() => {
		if (data.length === 0) return [0, 1];
		let minVal = Infinity;
		let maxVal = -Infinity;
		for (const point of data) {
			if (point.value < minVal) minVal = point.value;
			if (point.value > maxVal) maxVal = point.value;
		}
		if (!Number.isFinite(minVal) || !Number.isFinite(maxVal)) return [0, 1];
		const span = maxVal - minVal;
		if (span === 0) {
			const pad = Math.max(Math.abs(minVal) * 0.1, 1);
			return [minVal - pad, maxVal + pad];
		}
		return [minVal - span * 0.18, maxVal + span * 0.08];
	});
</script>

<Card hoverable padding="md" class={cn('flex flex-col', className)}>
	<div class="flex items-center justify-between gap-2">
		<span class="min-w-0 text-xs leading-snug font-medium text-muted-foreground">{label}</span>
		<Badge
			variant={resolvedBadgeVariant}
			class="shrink-0 px-2 py-0.5 font-mono text-[11px] tabular-nums"
		>
			{#if trend === 'up'}
				<TrendingUp class="h-3 w-3" aria-hidden="true" />
			{:else if trend === 'down'}
				<TrendingDown class="h-3 w-3" aria-hidden="true" />
			{:else}
				<Minus class="h-3 w-3" aria-hidden="true" />
			{/if}
			<span>{delta}</span>
		</Badge>
	</div>

	<div class="mt-2.5">
		<div class="font-mono text-2xl font-semibold tracking-tight text-foreground tabular-nums">
			{value}
		</div>
		{#if subtitle}
			<p class="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
		{/if}
	</div>

	<div class="mt-3 h-14 w-full">
		{#if data.length > 0}
			<Chart
				type="sparkline"
				{data}
				x="label"
				series={[{ key: 'default', label, value: 'value', color: accent }]}
				height="56px"
				{yDomain}
				yBaseline={null}
				yNice={false}
			/>
		{/if}
	</div>
</Card>
