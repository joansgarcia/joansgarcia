<script lang="ts">
	import { m } from '#lib/paraglide/messages.js';

	const linkClass = [
		'underline decoration-primary decoration-2 underline-offset-4',
		'focus-visible:outline-2 focus-visible:outline-offset-2',
		'focus-visible:outline-primary'
	];
</script>

<section aria-labelledby="about-title">
	<h1 id="about-title" class="sr-only">{m.about_title()}</h1>
	<div class="flex max-w-2xl flex-col gap-4 text-body-lg">
		<p>
			{m.about_intro()}
			<a
				href="https://www.linkedin.com/in/joansgarcia/"
				class={['font-semibold', linkClass]}
			>
				Joan Sebastian Garcia
			</a>{m.about_role()}
			<strong class="font-semibold">
				{m.about_location()}
			</strong>{m.about_experience()}
		</p>
		<p class="text-on-surface-variant">
			{m.about_passion_before()}
			<a
				href="https://github.com/joansgarcia"
				class={['text-on-surface', linkClass]}
			>
				{m.about_passion()}
			</a>{m.about_passion_after()}
		</p>
	</div>
</section>
