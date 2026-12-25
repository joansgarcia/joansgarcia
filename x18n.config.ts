import { defineConfig } from '@x18n/core';

const messagesImport = "import { m } from '#lib/paraglide/messages.js'";

export default defineConfig({
	sourceLocale: 'es',
	locales: ['es', 'en', 'pt-BR'],
	presets: ['paraglide'],
	resources: [{ pattern: 'i18n/messages/{locale}.json' }],
	ignoreKeys: ['$schema'],
	usage: { exclude: ['x18n.config.ts'] },
	checks: { 'missing-translation': 'error' },
	extract: {
		templates: [
			{
				template: "{m['{key}']({args})}",
				kinds: ['svelte-text'],
				imports: [messagesImport]
			},
			{
				template: "m['{key}']({args})",
				kinds: ['js-string', 'js-template'],
				imports: [messagesImport]
			}
		]
	}
});
