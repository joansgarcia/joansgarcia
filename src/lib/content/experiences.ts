import { m } from '#lib/paraglide/messages.js';

export type TextPart = {
	text: string;
	url?: string;
};

export type Experience = {
	id: string;
	role: () => string;
	company?: { name: string; url: string };
	startYear: number;
	endYear?: number;
	description: () => TextPart[];
};

export const experiences: Experience[] = [
	{
		id: 'current',
		role: () => m.experience_current_role(),
		company: { name: 'Efici', url: 'https://efici.co/' },
		startYear: 2023,
		description: () => [
			{ text: `${m.experience_current_description_before()} ` },
			{
				text: 'Ecco Efici',
				url: 'https://play.google.com/store/apps/details?id=com.domiplace.app'
			},
			{ text: `${m.experience_current_description_middle()} ` },
			{ text: 'Efici', url: 'https://admin.efici.co/' },
			{ text: ` ${m.experience_current_description_after()}` }
		]
	}
];
