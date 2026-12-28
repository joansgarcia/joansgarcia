import { error } from '@sveltejs/kit';
import type { Component } from 'svelte';
import type { PageLoad } from './$types';

const contentByPath = import.meta.glob<Component>(
	'../../../lib/content/blog/*/*.md',
	{ import: 'default' }
);

export const load: PageLoad = async ({ data }) => {
	const { slug, locale } = data.publication;
	const loadContent =
		contentByPath[`../../../lib/content/blog/${slug}/${locale}.md`];
	if (!loadContent) error(404);
	return { ...data, Content: await loadContent() };
};
