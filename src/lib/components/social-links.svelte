<script lang="ts">
	import Button from '#lib/components/ui/button.svelte';
	import Github from '#lib/icons/github.svelte';
	import Linkedin from '#lib/icons/linkedin.svelte';
	import X from '#lib/icons/x.svelte';
	import { m } from '#lib/paraglide/messages.js';

	const links = [
		{
			href: 'https://www.linkedin.com/in/joansgarcia/',
			label: 'LinkedIn',
			icon: Linkedin
		},
		{ href: 'https://x.com/__joansgarcia', label: 'X', icon: X },
		{ href: 'https://github.com/joansgarcia', label: 'GitHub', icon: Github }
	];
</script>

<nav aria-label={m.nav_social()}>
	<ul class="flex gap-1">
		{#each links as { href, label, icon: Icon } (href)}
			<li>
				<Button variant="icon" aria-label={label}>
					{#snippet render({ props })}
						<a {...props} {href} rel="me"><Icon /></a>
					{/snippet}
				</Button>
			</li>
		{/each}
	</ul>
</nav>
