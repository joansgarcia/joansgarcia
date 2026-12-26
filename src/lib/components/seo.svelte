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

	const person = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: profile.name,
		url: profile.siteUrl,
		jobTitle: m.seo_job_title(),
		description: m.seo_description(),
		sameAs: Object.values(profile.links)
	}).replaceAll('<', '\\u003c');
	const structuredData = `<script type="application/ld+json">${person}</${'script'}>`;
</script>

<svelte:head>
	<title>{m.seo_title()}</title>
	<meta name="description" content={m.seo_description()} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:title" content={m.seo_title()} />
	<meta property="og:description" content={m.seo_description()} />
	<meta property="og:url" content={profile.siteUrl} />
	<meta property="og:locale" content={OG_LOCALES[getLocale()]} />
	<meta property="og:image" content={IMAGE_URL} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={m.seo_image_alt()} />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:creator" content={profile.xHandle} />
	{@html structuredData}
</svelte:head>
