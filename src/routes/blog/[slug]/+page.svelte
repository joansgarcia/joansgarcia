<script lang="ts">
	import Prose from '#lib/components/prose.svelte';
	import Seo from '#lib/components/seo.svelte';
	import Chip from '#lib/components/ui/chip.svelte';
	import { formatDate } from '#lib/format-date.js';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale } from '#lib/paraglide/runtime.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const { publication, Content } = $derived(data);
</script>

<Seo article={{ ...publication, path: `/blog/${publication.slug}` }} />

<article class="mx-auto max-w-2xl">
	<header class="flex flex-col gap-4 border-b border-outline pb-8">
		<h1 lang={publication.locale} class="text-headline-lg wrap-break-word">
			{publication.title}
		</h1>
		<p lang={publication.locale} class="text-body-lg text-on-surface-variant">
			{publication.description}
		</p>
		<div class="flex flex-wrap items-center gap-2 font-mono text-mono-sm">
			{#each publication.topics as topic (topic)}
				<Chip lang={publication.locale}>{topic}</Chip>
			{/each}
			{#if publication.draft}
				<Chip variant="wip">{m.status_wip()}</Chip>
			{/if}
			<time
				datetime={publication.date}
				class="text-on-surface-variant tabular-nums"
			>
				{formatDate(publication.date)}
			</time>
		</div>
		{#if publication.locale !== getLocale()}
			<p class="text-body-md text-on-surface-variant">
				{m.publication_untranslated()}
			</p>
		{/if}
	</header>
	<Prose lang={publication.locale} class="mt-8">
		<Content />
	</Prose>
</article>
