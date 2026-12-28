import { profile } from '#lib/content/profile.js';
import { getPublications } from '#lib/server/publications.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
	const paths = ['/', ...getPublications().map(({ slug }) => `/blog/${slug}`)];
	const urls = paths
		.map((path) => new URL(path, profile.siteUrl).href)
		.map((url) => `\t<url>\n\t\t<loc>${url}</loc>\n\t</url>`)
		.join('\n');
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(sitemap, {
		headers: { 'Content-Type': 'application/xml' }
	});
};
