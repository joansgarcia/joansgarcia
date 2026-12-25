<script lang="ts">
	import {
		AboutSection,
		ExperienceSection,
		ProjectsSection,
		PublicationsSection
	} from '#lib';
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
