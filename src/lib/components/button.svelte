<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { Button } from '@ui-sdk/svelte/button';

	const baseClass = [
		'rounded-sm no-underline transition motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0',
		'focus-visible:outline-offset-2',
		'hover:not-data-disabled:not-data-pending:-translate-0.5',
		'hover:not-data-disabled:not-data-pending:border-red-accent',
		'hover:not-data-disabled:not-data-pending:shadow-offset'
	];

	const variantClasses = {
		primary: 'h-auto border-primary bg-primary p-3 font-mono text-mono-md text-on-primary dark:shadow-on-surface',
		icon: 'size-10 border-outline bg-surface-container p-0 text-on-surface-container',
		'with-icon': 'h-auto gap-2 border-outline bg-surface-container p-3 font-mono text-mono-md text-on-surface-container'
	};

	type Props = ComponentProps<typeof Button> &
		({ variant?: 'primary' | 'with-icon' } | { variant: 'icon'; 'aria-label': string });

	let { variant = 'primary', class: className, ...rest }: Props = $props();
</script>

<Button {...rest} class={[baseClass, variantClasses[variant], className]} />
