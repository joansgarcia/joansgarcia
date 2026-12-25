<script lang="ts">
	import './layout.css';
	import { Preferences } from '@ui-sdk/svelte/preferences';
	import { colorScheme, favicon, SiteFooter, SiteHeader } from '#lib';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Preferences preferences={[colorScheme]}>
	<div class="mx-auto max-w-4xl px-page-x">
		<SiteHeader />
		<main class="py-section">
			{@render children()}
		</main>
		<SiteFooter />
	</div>
</Preferences>
