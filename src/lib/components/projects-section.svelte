<script lang="ts">
	import ProjectCard from '#lib/components/project-card.svelte';
	import ArrowRight from '#lib/icons/arrow-right.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import { portfolio } from '#lib/projects/portfolio.js';

	const MORE_PROJECTS_URL = 'https://github.com/joansgarcia?tab=repositories';
</script>

<section aria-labelledby="projects-title">
	<div class="flex items-center justify-between gap-4">
		<h2 id="projects-title" class="text-headline-md">{m.projects_title()}</h2>
		<a
			href={MORE_PROJECTS_URL}
			aria-label={m.projects_more_label()}
			class={[
				'flex items-center gap-1 py-1 font-mono text-mono-md',
				'text-interactive no-underline',
				'transition motion-reduce:transition-none',
				'focus-visible:outline-2 focus-visible:outline-offset-2',
				'focus-visible:outline-primary'
			]}
		>
			{m.projects_more()}
			<ArrowRight aria-hidden="true" class="size-4" />
		</a>
	</div>
	<ul class="mt-4 grid gap-4 md:grid-cols-2">
		{#each portfolio as project (project.githubPath)}
			<li><ProjectCard {project} /></li>
		{/each}
	</ul>
</section>
