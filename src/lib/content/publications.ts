export type Publication = {
	url: string;
	title: () => string;
	description: () => string;
	topic: () => string;
	date: string;
};

export const publications: Publication[] = [];
