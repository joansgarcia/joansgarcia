<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';
	import { getLocale, setLocale, type Locale } from '#lib/paraglide/runtime.js';

	const localeOptions: { locale: Locale; code: string; name: string }[] = [
		{ locale: 'es', code: 'ES', name: 'Español' },
		{ locale: 'en', code: 'EN', name: 'English' },
		{ locale: 'pt-BR', code: 'PT', name: 'Português (Brasil)' }
	];
</script>

<div
	role="group"
	aria-label={m.nav_language()}
	class="flex h-10 items-stretch gap-1 rounded-sm border border-outline bg-surface-container p-1"
>
	{#each localeOptions as { locale, code, name } (locale)}
		<button
			type="button"
			lang={locale}
			aria-label="{code}, {name}"
			aria-pressed={locale === getLocale()}
			onclick={() => setLocale(locale)}
			class="flex cursor-pointer items-center rounded-sm px-2 font-mono text-mono-sm text-on-surface-variant transition not-aria-pressed:hover:bg-surface-container-high not-aria-pressed:hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-pressed:bg-primary aria-pressed:text-on-primary motion-reduce:transition-none"
		>
			{code}
		</button>
	{/each}
</div>
