import type { Component } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';
import type { Technology } from '#lib/content/technologies.js';
import Pulse from '#lib/icons/pulse.svelte';
import { m } from '#lib/paraglide/messages.js';

export type Project = {
	name: string;
	githubUrl: string;
	websiteUrl?: string;
	description: () => string;
	icon?: Component<SVGAttributes<SVGSVGElement>>;
	stack: Technology[];
	status?: 'updated' | 'wip';
};

export const projects: Project[] = [
	{
		name: 'Trace',
		githubUrl: 'https://github.com/joansgarcia/trace',
		description: () => m.project_trace(),
		icon: Pulse,
		stack: ['Go', 'SQLite', 'Svelte', 'Tailwind'],
		status: 'wip'
	}
];
