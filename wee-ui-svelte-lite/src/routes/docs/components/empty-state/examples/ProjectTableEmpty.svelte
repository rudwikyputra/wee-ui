<script lang="ts">
	import { FolderKanban, Plus, RotateCcw, Search, SearchX } from 'lucide-svelte';
	import Button from '#lib/components/ui/Button.svelte';
	import Card from '#lib/components/ui/Card.svelte';
	import EmptyState from '#lib/components/ui/EmptyState.svelte';
	import Input from '#lib/components/ui/Input.svelte';

	type Project = {
		id: string;
		name: string;
		environment: string;
		lastDeploy: string;
		status: 'Healthy' | 'Building';
	};

	const starterProjects: Project[] = [
		{
			id: 'prj_01',
			name: 'Core API',
			environment: 'production',
			lastDeploy: '2m ago',
			status: 'Healthy'
		},
		{
			id: 'prj_02',
			name: 'Billing Worker',
			environment: 'production',
			lastDeploy: '18m ago',
			status: 'Healthy'
		},
		{
			id: 'prj_03',
			name: 'Docs Portal',
			environment: 'preview',
			lastDeploy: '1h ago',
			status: 'Building'
		}
	];

	let projects = $state<Project[]>([]);
	let query = $state('');

	const filteredProjects = $derived.by(() => {
		const term = query.trim().toLowerCase();
		if (!term) return projects;
		return projects.filter(
			(project) =>
				project.name.toLowerCase().includes(term) ||
				project.environment.toLowerCase().includes(term) ||
				project.id.toLowerCase().includes(term)
		);
	});

	function createProjects() {
		projects = starterProjects;
		query = '';
	}

	function resetTable() {
		projects = [];
		query = '';
	}
</script>

<Card padding="none" class="w-full overflow-hidden">
	<div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
		<div class="flex items-center gap-2">
			<h4 class="text-sm font-semibold text-foreground">Projects</h4>
			<span
				class="inline-flex items-center rounded-full border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground tabular-nums"
			>
				{filteredProjects.length}
			</span>
		</div>

		<div class="flex flex-wrap items-center gap-2">
			<Input
				aria-label="Search projects"
				placeholder="Search projects..."
				bind:value={query}
				class="w-full sm:w-52"
			>
				{#snippet leading()}
					<Search class="h-3.5 w-3.5" />
				{/snippet}
			</Input>

			{#if projects.length > 0}
				<Button variant="outline" size="sm" onclick={resetTable}>
					<RotateCcw class="h-3.5 w-3.5" />
					Reset
				</Button>
			{:else}
				<Button size="sm" onclick={createProjects}>
					<Plus class="h-3.5 w-3.5" />
					New project
				</Button>
			{/if}
		</div>
	</div>

	<div class="overflow-x-auto">
		<table class="w-full border-collapse text-left text-sm">
			<caption class="sr-only">Workspace projects</caption>
			<thead
				class="border-b border-border bg-surface-subtle/60 text-xs font-medium text-muted-foreground"
			>
				<tr>
					<th scope="col" class="px-5 py-2.5">Project</th>
					<th scope="col" class="px-5 py-2.5">Environment</th>
					<th scope="col" class="px-5 py-2.5">Last deploy</th>
					<th scope="col" class="px-5 py-2.5 text-right">Status</th>
				</tr>
			</thead>
			<tbody class="divide-y divide-border text-foreground">
				{#if filteredProjects.length > 0}
					{#each filteredProjects as project (project.id)}
						<tr>
							<td class="px-5 py-3">
								<p class="font-medium text-foreground">{project.name}</p>
								<p class="font-mono text-xs text-muted-foreground tabular-nums">{project.id}</p>
							</td>
							<td class="px-5 py-3 font-mono text-xs text-muted-foreground">
								{project.environment}
							</td>
							<td class="px-5 py-3 font-mono text-xs text-muted-foreground tabular-nums">
								{project.lastDeploy}
							</td>
							<td class="px-5 py-3 text-right">
								<span
									class="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-foreground"
								>
									<span
										class={project.status === 'Healthy'
											? 'h-1.5 w-1.5 rounded-full bg-pop-mint'
											: 'h-1.5 w-1.5 rounded-full bg-pop-amber'}
										aria-hidden="true"
									></span>
									{project.status}
								</span>
							</td>
						</tr>
					{/each}
				{:else}
					<tr>
						<td colspan="4" class="p-0">
							{#if projects.length === 0}
								<EmptyState
									bordered={false}
									compact
									title="No projects in this workspace"
									description="Create your first project to configure environments, custom domains, and deploy hooks."
								>
									{#snippet icon()}
										<FolderKanban class="h-4 w-4" />
									{/snippet}
									{#snippet action()}
										<Button size="sm" onclick={createProjects}>
											<Plus class="h-3.5 w-3.5" />
											Create project
										</Button>
									{/snippet}
								</EmptyState>
							{:else}
								<EmptyState
									bordered={false}
									compact
									role="status"
									title="No projects match your search"
									description={`Nothing matched "${query.trim()}". Clear the search filter to see all projects.`}
								>
									{#snippet icon()}
										<SearchX class="h-4 w-4" />
									{/snippet}
									{#snippet action()}
										<Button variant="outline" size="sm" onclick={() => (query = '')}>
											Clear search
										</Button>
									{/snippet}
								</EmptyState>
							{/if}
						</td>
					</tr>
				{/if}
			</tbody>
		</table>
	</div>
</Card>
