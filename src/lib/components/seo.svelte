<script lang="ts">
	import { profile } from '#lib/content/profile.js';
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, type Locale } from '#lib/paraglide/runtime.js';

	const IMAGE_URL = new URL('/og.png', profile.siteUrl).href;
	const OG_LOCALES: Record<Locale, string> = {
		es: 'es_LA',
		en: 'en_US',
		'pt-BR': 'pt_BR'
	};

	type Article = {
		title: string;
		description: string;
		path: string;
		date: string;
		locale: Locale;
	};

	let { article }: { article?: Article } = $props();

	const title = $derived(
		article ? `${article.title} | ${profile.name}` : m.seo_title()
	);
	const description = $derived(article?.description ?? m.seo_description());
	const url = $derived(new URL(article?.path ?? '/', profile.siteUrl).href);
	const locale = $derived(article?.locale ?? getLocale());

	const person = {
		'@type': 'Person',
		name: profile.name,
		url: profile.siteUrl,
		jobTitle: m.seo_job_title(),
		description: m.seo_description(),
		sameAs: Object.values(profile.links)
	};
	const schema = $derived(
		article
			? {
					'@type': 'BlogPosting',
					headline: article.title,
					description,
					url,
					image: IMAGE_URL,
					datePublished: article.date,
					inLanguage: locale,
					author: person
				}
			: person
	);
	const structuredData = $derived(
		`<script type="application/ld+json">${JSON.stringify({
			'@context': 'https://schema.org',
			...schema
		}).replaceAll('<', '\\u003c')}</${'script'}>`
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content={article ? 'article' : 'website'} />
	{#if article}
		<meta property="article:published_time" content={article.date} />
	{/if}
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:locale" content={OG_LOCALES[locale]} />
	<meta property="og:image" content={IMAGE_URL} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={m.seo_image_alt()} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content={profile.xHandle} />
	{@html structuredData}
</svelte:head>
