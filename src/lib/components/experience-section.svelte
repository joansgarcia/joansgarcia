<script lang="ts">
	import TimelineItem from '#lib/components/ui/timeline-item.svelte';
	import Timeline from '#lib/components/ui/timeline.svelte';
	import { experiences } from '#lib/content/experiences.js';
	import ArrowUpRight from '#lib/icons/arrow-up-right.svelte';
	import { m } from '#lib/paraglide/messages.js';
</script>

<section aria-labelledby="experience-title">
	<h2 id="experience-title" class="text-headline-md">
		{m.experience_title()}
	</h2>
	<Timeline aria-labelledby="experience-title" class="mt-4">
		{#each experiences as experience (experience.id)}
			<TimelineItem>
				{#snippet time()}
					<time datetime={String(experience.startYear)}>
						{experience.startYear}
					</time>
					—
					{#if experience.endYear}
						<time datetime={String(experience.endYear)}>
							{experience.endYear}
						</time>
					{:else}
						{m.experience_present()}
					{/if}
				{/snippet}
				{#snippet title()}
					{experience.role()}
					{#if experience.company}
						<span class="mx-1 font-mono text-mono-md text-on-surface-variant">
							@
						</span>
						<a
							href={experience.company.url}
							class={[
								'inline-flex items-center gap-1',
								'font-mono text-mono-md text-interactive',
								'underline decoration-primary decoration-2 underline-offset-4',
								'transition motion-reduce:transition-none',
								'focus-visible:outline-2 focus-visible:outline-offset-2',
								'focus-visible:outline-primary'
							]}
						>
							{experience.company.name}
							<ArrowUpRight
								aria-hidden="true"
								class="size-4 shrink-0 text-primary"
							/>
						</a>
					{/if}
				{/snippet}
				{#each experience.description() as part (part.text)}
					{#if part.url}
						<a
							href={part.url}
							class={[
								'text-on-surface',
								'underline decoration-primary decoration-2 underline-offset-4',
								'focus-visible:outline-2 focus-visible:outline-offset-2',
								'focus-visible:outline-primary'
							]}
						>
							{part.text}
						</a>
					{:else}
						{part.text}
					{/if}
				{/each}
			</TimelineItem>
		{/each}
	</Timeline>
</section>
