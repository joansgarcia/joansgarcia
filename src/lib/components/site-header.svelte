<script lang="ts">
	import LocaleSwitch from '#lib/components/locale-switch.svelte';
	import SocialLinks from '#lib/components/social-links.svelte';
	import ThemeSelect from '#lib/components/theme-select.svelte';
	import { m } from '#lib/paraglide/messages.js';
</script>

<header
	class={[
		'flex flex-wrap items-center justify-between gap-x-3 gap-y-4',
		'border-b border-outline py-5 sm:justify-start'
	]}
>
	<a
		href="/"
		aria-label="joangarcia.dev, {m.nav_home()}"
		class={[
			'flex items-center gap-2 font-mono text-mono-md',
			'text-interactive no-underline transition motion-reduce:transition-none',
			'focus-visible:outline-2 focus-visible:outline-offset-2',
			'focus-visible:outline-primary',
			'sm:me-auto'
		]}
	>
		<span aria-hidden="true" class="size-2 bg-primary"></span>
		joangarcia.dev
	</a>
	<div class="order-last w-full sm:order-0 sm:w-auto">
		<SocialLinks />
	</div>
	<div aria-hidden="true" class="hidden h-6 w-px bg-outline sm:block"></div>
	<div class="flex gap-2">
		<LocaleSwitch />
		<ThemeSelect />
	</div>
</header>
