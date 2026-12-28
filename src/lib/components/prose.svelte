<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div {...rest} class={['prose text-body-lg wrap-break-word', className]}>
	{@render children?.()}
</div>

<style>
	.prose :global {
		> * + * {
			margin-top: 20px;
		}

		h2 {
			margin-top: 48px;
			font-size: var(--text-headline-md);
			font-weight: var(--text-headline-md--font-weight);
			line-height: var(--text-headline-md--line-height);
			letter-spacing: var(--text-headline-md--letter-spacing);
		}

		h3 {
			margin-top: 32px;
			font-size: var(--text-title-md);
			font-weight: var(--text-title-md--font-weight);
			line-height: var(--text-title-md--line-height);
		}

		:is(h2, h3) + * {
			margin-top: 12px;
		}

		a {
			text-decoration: underline var(--color-primary);
			text-underline-offset: 4px;
		}

		a:focus-visible {
			outline: 2px solid var(--color-primary);
			outline-offset: 2px;
		}

		ul,
		ol {
			padding-inline-start: 24px;
		}

		ul {
			list-style: square;
		}

		ol {
			list-style: decimal;
		}

		li + li,
		li > :is(ul, ol) {
			margin-top: 8px;
		}

		li::marker {
			color: var(--color-on-surface-variant);
		}

		blockquote {
			border-inline-start: 2px solid var(--color-primary);
			padding-inline-start: 16px;
			color: var(--color-on-surface-variant);
		}

		hr {
			margin-block: 32px;
			border-color: var(--color-outline);
		}

		img {
			border: 1px solid var(--color-outline);
			border-radius: var(--radius);
		}

		table {
			display: block;
			overflow-x: auto;
			font-size: var(--text-body-md);
			line-height: var(--text-body-md--line-height);
		}

		:is(th, td) {
			border: 1px solid var(--color-outline);
			padding: 8px 12px;
			text-align: start;
		}

		code {
			border: 1px solid var(--color-outline);
			border-radius: var(--radius-sm);
			background-color: var(--color-surface-container-high);
			padding: 2px 4px;
			font-size: var(--text-mono-md);
		}

		pre {
			overflow-x: auto;
			border: 1px solid var(--color-outline);
			border-radius: var(--radius);
			background-color: var(--color-surface-container);
			padding: 16px;
			font-size: var(--text-mono-md);
			line-height: var(--text-mono-md--line-height);
			tab-size: 2;
		}

		pre code {
			border: 0;
			background-color: transparent;
			padding: 0;
			font-size: inherit;
		}

		.twinkleplop :is(.keyword, .deleted, .tag_name, .svelte_block) {
			color: var(--color-on-primary-tint);
		}

		.twinkleplop :is(.comment, .punctuation, .prompt) {
			color: var(--color-on-surface-variant);
		}
	}
</style>
