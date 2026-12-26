<script lang="ts">
	import Button from '#lib/components/ui/button.svelte';
	import { profile } from '#lib/content/profile.js';
	import Github from '#lib/icons/github.svelte';
	import Linkedin from '#lib/icons/linkedin.svelte';
	import X from '#lib/icons/x.svelte';
	import { m } from '#lib/paraglide/messages.js';

	const links = [
		{
			href: profile.links.linkedin,
			label: 'LinkedIn',
			icon: Linkedin
		},
		{ href: profile.links.x, label: 'X', icon: X },
		{ href: profile.links.github, label: 'GitHub', icon: Github }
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
