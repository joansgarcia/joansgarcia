<script lang="ts">
	import Card from '#lib/components/ui/card.svelte';
	import Chip from '#lib/components/ui/chip.svelte';
	import type { Publication } from '#lib/content/publications.js';
	import { formatDate } from '#lib/format-date.js';
	import ArrowRight from '#lib/icons/arrow-right.svelte';
	import { m } from '#lib/paraglide/messages.js';

	const interactiveClass = [
		'text-on-surface/70 transition motion-reduce:transition-none',
		'group-focus-within:text-on-surface group-hover:text-on-surface'
	];

	let { publication }: { publication: Publication } = $props();
</script>

<Card class="group relative flex flex-col gap-3">
	<h3 class="text-title-md wrap-break-word">
		<a
			href={publication.url}
			class={[
				'no-underline outline-none after:absolute after:inset-0',
				'focus-visible:after:outline-2 focus-visible:after:outline-offset-2',
				'focus-visible:after:outline-primary',
				interactiveClass
			]}
		>
			{publication.title()}
		</a>
	</h3>
	<p class="text-body-md text-on-surface-variant">
		{publication.description()}
	</p>
	<div class="flex flex-wrap items-center gap-2 font-mono text-mono-sm">
		<Chip>{publication.topic()}</Chip>
		<time
			datetime={publication.date}
			class="text-on-surface-variant tabular-nums"
		>
			{formatDate(publication.date)}
		</time>
		<span
			aria-hidden="true"
			class={['ms-auto flex items-center gap-1', interactiveClass]}
		>
			{m.publications_read_more()}
			<ArrowRight class="size-4" />
		</span>
	</div>
</Card>
