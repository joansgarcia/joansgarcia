<script lang="ts">
	import Card from '#lib/components/card.svelte';
	import Chip from '#lib/components/chip.svelte';
	import ArrowUpRight from '#lib/icons/arrow-up-right.svelte';
	import Github from '#lib/icons/github.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import type { Project } from '#lib/projects/project.js';

	const linkClass = [
		'text-interactive no-underline transition motion-reduce:transition-none',
		'focus-visible:outline-2 focus-visible:outline-offset-2',
		'focus-visible:outline-primary'
	];

	const statusLabels = {
		updated: () => m.status_updated(),
		wip: () => m.status_wip()
	};

	let { project }: { project: Project } = $props();

	const Icon = $derived(project.icon);
</script>

<Card class="flex h-full flex-col gap-3">
	<div class="flex items-center gap-2">
		<Icon aria-hidden="true" class="size-4 shrink-0 text-primary" />
		<h3 class="me-auto min-w-0 text-title-md wrap-break-word">
			<a href={project.url} class={linkClass}>
				{project.name}
				<ArrowUpRight aria-hidden="true" class="inline size-4" />
			</a>
		</h3>
		{#if project.status}
			<Chip variant={project.status}>{statusLabels[project.status]()}</Chip>
		{/if}
		<a
			href={project.githubUrl}
			aria-label={m.project_github({ name: project.name })}
			class={['-me-1 shrink-0 p-1', linkClass]}
		>
			<Github aria-hidden="true" class="size-4" />
		</a>
	</div>
	{#if project.description}
		<p class="text-body-md text-on-surface-variant">{project.description()}</p>
	{/if}
	{#if project.stack.length > 0}
		<ul class="mt-auto flex flex-wrap gap-1 pt-1">
			{#each project.stack as technology (technology)}
				<li class="flex"><Chip>{technology}</Chip></li>
			{/each}
		</ul>
	{/if}
</Card>
