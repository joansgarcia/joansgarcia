import type { Component } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';
import Go from '#lib/icons/go.svelte';
import Sqlite from '#lib/icons/sqlite.svelte';
import Svelte from '#lib/icons/svelte.svelte';
import Tailwind from '#lib/icons/tailwind.svelte';

export type Technology = keyof typeof technologyIcons;

export const technologyIcons = {
	Go,
	SQLite: Sqlite,
	Svelte,
	Tailwind
} satisfies Record<string, Component<SVGAttributes<SVGSVGElement>>>;
