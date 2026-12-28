<script lang="ts">
	import AboutSection from '#lib/components/about-section.svelte';
	import ExperienceSection from '#lib/components/experience-section.svelte';
	import ProjectsSection from '#lib/components/projects-section.svelte';
	import PublicationsSection from '#lib/components/publications-section.svelte';
	import Seo from '#lib/components/seo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<Seo />

<div class="flex flex-col gap-section">
	<AboutSection />
	<ProjectsSection />
	<ExperienceSection />
	<PublicationsSection publications={data.publications} />
</div>
