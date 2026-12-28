<script lang="ts">
	import PublicationCard from '#lib/components/publication-card.svelte';
	import { m } from '#lib/paraglide/messages.js';
	import type { Publication } from '#lib/server/publications.js';

	let { publications }: { publications: Publication[] } = $props();
</script>

<section aria-labelledby="publications-title">
	<h2 id="publications-title" class="text-headline-md">
		{m.publications_title()}
	</h2>
	{#if publications.length > 0}
		<ul class="mt-4 flex flex-col gap-3">
			{#each publications as publication (publication.slug)}
				<li><PublicationCard {publication} /></li>
			{/each}
		</ul>
	{:else}
		<p class="mt-4 text-body-md text-on-surface-variant">
			{m.publications_empty()}
		</p>
	{/if}
</section>
