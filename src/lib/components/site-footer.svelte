<script lang="ts">
	import { version } from '$app/env';
	import { formatDate } from '#lib/format-date.js';
	import { m } from '#lib/paraglide/messages.js';

	const lastUpdated = new Date(Number(version)).toISOString();
	const year = lastUpdated.slice(0, 4);
</script>

<footer
	class={[
		'flex flex-wrap items-center justify-between gap-x-4 gap-y-2',
		'border-t border-outline py-5',
		'font-mono text-mono-sm text-on-surface-variant tabular-nums'
	]}
>
	<p>Joan Garcia © {year}</p>
	<p>
		{m.footer_updated()}
		<time datetime={lastUpdated}>{formatDate(lastUpdated)}</time>
	</p>
</footer>
