import { getLocale } from '#lib/paraglide/runtime.js';

export function formatDate(isoDate: string): string {
	return new Intl.DateTimeFormat(getLocale(), {
		day: '2-digit',
		month: 'short',
		year: 'numeric',
		timeZone: 'UTC'
	}).format(new Date(isoDate));
}
