import type { Component } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';
import Folder from '#lib/icons/folder.svelte';

const GITHUB_URL = 'https://github.com';

export type ProjectStatus = 'updated' | 'wip';

export type Project = {
	githubPath: string;
	githubUrl: string;
	url: string;
	name: string;
	icon: Component<SVGAttributes<SVGSVGElement>>;
	stack: string[];
	description?: () => string;
	status?: ProjectStatus;
};

export function project(githubPath: string): ProjectBuilder {
	return new ProjectBuilder(githubPath);
}

class ProjectBuilder {
	#project: Project;

	constructor(githubPath: string) {
		const githubUrl = `${GITHUB_URL}/${githubPath}`;
		this.#project = {
			githubPath,
			githubUrl,
			url: githubUrl,
			name: githubPath.split('/').at(-1) ?? githubPath,
			icon: Folder,
			stack: []
		};
	}

	name(name: string): this {
		this.#project.name = name;
		return this;
	}

	description(description: () => string): this {
		this.#project.description = description;
		return this;
	}

	website(url: string): this {
		this.#project.url = url;
		return this;
	}

	icon(icon: Project['icon']): this {
		this.#project.icon = icon;
		return this;
	}

	stack(...stack: string[]): this {
		this.#project.stack = stack;
		return this;
	}

	status(status: ProjectStatus): this {
		this.#project.status = status;
		return this;
	}

	build(): Project {
		return { ...this.#project };
	}
}
