<script lang="ts">
	import type { Snippet } from 'svelte';
	import {
		TimelineConnector,
		TimelineDescription,
		TimelineItem,
		TimelineMarker,
		TimelineTime,
		TimelineTitle
	} from '@ui-sdk/svelte/timeline';

	type Props = {
		time: Snippet;
		title: Snippet;
		children: Snippet;
	};

	let { time, title, children }: Props = $props();
</script>

<TimelineItem
	class={[
		'relative flex flex-col gap-1 ps-9 pb-8 last:pb-0',
		'focus-visible:outline-2 focus-visible:outline-offset-2',
		'focus-visible:outline-primary'
	]}
>
	<TimelineConnector class="absolute inset-y-0 start-2 w-px bg-outline" />
	<TimelineMarker
		class={[
			'absolute start-1 top-1 size-2.25 bg-primary',
			'outline-2 outline-surface'
		]}
	/>
	<TimelineTime>
		{#snippet render({ props })}
			<p
				{...props}
				class={[
					'font-mono text-mono-sm text-on-surface-variant',
					'uppercase tabular-nums'
				]}
			>
				{@render time()}
			</p>
		{/snippet}
	</TimelineTime>
	<TimelineTitle>
		{#snippet render({ props })}
			<h3 {...props} class="text-title-md">{@render title()}</h3>
		{/snippet}
	</TimelineTitle>
	<TimelineDescription class="max-w-2xl text-body-md text-on-surface-variant">
		{@render children()}
	</TimelineDescription>
</TimelineItem>
