<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';

	const baseClass = [
		'inline-flex shrink-0 items-center gap-1 rounded-sm border px-2 py-1',
		'font-mono tabular-nums [&_svg]:h-3 [&_svg]:w-auto [&_svg]:shrink-0'
	];

	const variantClasses = {
		stack: [
			'border-outline bg-surface-container-high',
			'text-mono-sm text-on-surface-variant'
		],
		updated: [
			'border-on-brutalist-yellow bg-brutalist-yellow',
			'text-mono-xs text-on-brutalist-yellow uppercase'
		],
		wip: [
			'border-primary bg-primary-tint',
			'text-mono-xs text-on-primary-tint uppercase'
		]
	};

	type Props = HTMLAttributes<HTMLSpanElement> & {
		variant?: keyof typeof variantClasses;
	};

	let {
		variant = 'stack',
		class: className,
		children,
		...rest
	}: Props = $props();
</script>

<span {...rest} class={[baseClass, variantClasses[variant], className]}>
	{@render children?.()}
</span>
