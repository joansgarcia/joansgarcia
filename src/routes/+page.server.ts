import { getPublications } from '#lib/server/publications.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	publications: getPublications()
});
