<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		class: className,
		children,
		...rest
	}: HTMLAttributes<HTMLElement> = $props();
</script>

<article
	{...rest}
	class={[
		'rounded border border-outline',
		'bg-surface-container p-4 text-on-surface-container',
		className
	]}
>
	{@render children?.()}
</article>
