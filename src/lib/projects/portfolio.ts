import Pulse from '#lib/icons/pulse.svelte';
import { m } from '#lib/paraglide/messages.js';
import { project, type Project } from '#lib/projects/project.js';

export const portfolio: Project[] = [
	project('joansgarcia/trace')
		.name('Trace')
		.description(() => m.project_trace())
		.icon(Pulse)
		.stack('Go', 'SQLite', 'Svelte')
		.status('wip')
		.build()
];
