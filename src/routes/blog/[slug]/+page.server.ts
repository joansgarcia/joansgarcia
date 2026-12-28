import { error } from '@sveltejs/kit';
import { getPublication } from '#lib/server/publications.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
	const publication = getPublication(params.slug);
	if (!publication) error(404);
	return { publication };
};
