import { dev } from '$app/env';
import {
	baseLocale,
	getLocale,
	isLocale,
	type Locale
} from '#lib/paraglide/runtime.js';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const REQUIRED_FIELDS = ['title', 'description', 'date'] as const;

const metadataByPath = import.meta.glob<Record<string, unknown> | undefined>(
	'../content/blog/*/*.md',
	{ query: '?metadata', import: 'metadata', eager: true }
);

type Frontmatter = Record<(typeof REQUIRED_FIELDS)[number], string> & {
	topics: string[];
	draft: boolean;
};

export type Publication = Frontmatter & { slug: string; locale: Locale };

const translations = Object.entries(metadataByPath)
	.map(([path, metadata]) => parsePublication(path, metadata))
	.filter(({ draft }) => dev || !draft);

export function getPublications(): Publication[] {
	const slugs = new Set(translations.map(({ slug }) => slug));
	return [...slugs]
		.flatMap((slug) => getPublication(slug) ?? [])
		.toSorted((a, b) => b.date.localeCompare(a.date));
}

export function getPublication(slug: string): Publication | undefined {
	const available = translations.filter(
		(translation) => translation.slug === slug
	);
	return (
		available.find(({ locale }) => locale === getLocale()) ??
		available.find(({ locale }) => locale === baseLocale) ??
		available[0]
	);
}

function parsePublication(
	path: string,
	metadata: Record<string, unknown> = {}
): Publication {
	const [slug = '', file = ''] = path.split('/').slice(-2);
	const locale = file.replace(/\.md$/, '');
	if (!isLocale(locale)) {
		throw new Error(`${path}: "${locale}" is not a supported locale`);
	}
	const { title, description, date } = Object.fromEntries(
		REQUIRED_FIELDS.map((field) => [field, readText(path, metadata, field)])
	) as Record<(typeof REQUIRED_FIELDS)[number], string>;
	if (!DATE_PATTERN.test(date) || Number.isNaN(Date.parse(date))) {
		throw new Error(`${path}: "date" must be a valid YYYY-MM-DD date`);
	}
	const topics = readTopics(path, metadata);
	const { draft = false } = metadata;
	if (typeof draft !== 'boolean') {
		throw new Error(`${path}: "draft" must be true or false`);
	}
	return { slug, locale, title, description, topics, date, draft };
}

function readText(
	path: string,
	metadata: Record<string, unknown>,
	field: string
): string {
	const value = metadata[field];
	if (!isText(value)) {
		throw new Error(`${path}: "${field}" is required and must be text`);
	}
	return value;
}

function readTopics(
	path: string,
	{ topics }: Record<string, unknown>
): string[] {
	if (!Array.isArray(topics) || topics.length === 0 || !topics.every(isText)) {
		throw new Error(`${path}: "topics" must be a list with at least one text`);
	}
	return [...new Set(topics)];
}

function isText(value: unknown): value is string {
	return typeof value === 'string' && value.trim() !== '';
}
