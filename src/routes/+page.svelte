<script lang="ts">
	import AboutSection from '#lib/components/about-section.svelte';
	import ExperienceSection from '#lib/components/experience-section.svelte';
	import ProjectsSection from '#lib/components/projects-section.svelte';
	import PublicationsSection from '#lib/components/publications-section.svelte';
</script>

<svelte:head>
	<title>Joan Garcia</title>
</svelte:head>

<div class="flex flex-col gap-section">
	<AboutSection />
	<ProjectsSection />
	<ExperienceSection />
	<PublicationsSection />
</div>
