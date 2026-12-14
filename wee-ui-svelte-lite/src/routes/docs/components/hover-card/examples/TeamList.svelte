<script lang="ts">
	import Badge from '#lib/components/ui/Badge.svelte';
	import HoverCard from '#lib/components/ui/HoverCard.svelte';

	const people = [
		{ handle: 'nadia', name: 'Nadia Rahma', role: 'Design', status: 'Online', tasks: 12 },
		{ handle: 'bayu', name: 'Bayu Pratama', role: 'Engineering', status: 'Away', tasks: 7 },
		{ handle: 'sari', name: 'Sari Wulandari', role: 'Support', status: 'Online', tasks: 21 }
	];
</script>

<ul
	class="w-full max-w-sm divide-y divide-border rounded-xl border border-border bg-surface text-sm"
>
	{#each people as person (person.handle)}
		<li class="flex items-center justify-between px-4 py-3">
			<HoverCard side="right" align="start">
				{#snippet trigger({ props })}
					<a
						href={`https://example.com/people/${person.handle}`}
						class="font-medium hover:text-primary"
						{...props}
					>
						{person.name}
					</a>
				{/snippet}
				<p class="font-semibold">{person.name}</p>
				<p class="text-muted-foreground">{person.role}</p>
				<div class="mt-3 flex items-center gap-2">
					<Badge variant={person.status === 'Online' ? 'mint' : 'amber'} dot>{person.status}</Badge>
					<span class="text-xs text-muted-foreground">
						<span class="font-mono tabular-nums">{person.tasks}</span> open tasks
					</span>
				</div>
			</HoverCard>
			<span class="text-xs text-muted-foreground">{person.role}</span>
		</li>
	{/each}
</ul>
