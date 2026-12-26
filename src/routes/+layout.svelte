<script lang="ts">
	import './layout.css';
	import { Preferences } from '@ui-sdk/svelte/preferences';
	import { colorScheme } from '#lib/color-scheme.js';
	import SiteFooter from '#lib/components/site-footer.svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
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
