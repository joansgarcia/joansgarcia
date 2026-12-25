<script lang="ts" module>
	import type { Component } from 'svelte';
	import type { SVGAttributes } from 'svelte/elements';

	export type SelectOption<Value extends string> = {
		value: Value;
		label: string;
		icon?: Component<SVGAttributes<SVGSVGElement>>;
	};
</script>

<script lang="ts" generics="Value extends string">
	import type { Snippet } from 'svelte';
	import {
		Select,
		SelectContent,
		SelectItem,
		SelectItemIcon,
		SelectItemIndicator,
		SelectTrigger,
		SelectValue
	} from '@ui-sdk/svelte/select';

	const triggerBaseClass = [
		'rounded-sm border-outline bg-surface-container text-on-surface-container',
		'transition motion-reduce:transition-none focus-visible:outline-offset-2',
		'hover:not-data-disabled:-translate-0.5 hover:not-data-disabled:border-red-accent hover:not-data-disabled:shadow-offset'
	];

	const triggerVariantClasses = {
		default: 'h-10 px-3 font-mono text-mono-md',
		icon: 'size-10 min-w-0 justify-center p-0 [&_svg]:size-4 [&_svg]:shrink-0'
	};

	type Props = {
		'aria-label': string;
		options: SelectOption<Value>[];
		value: Value;
		onValueChange: (value: Value) => void;
		class?: string;
	} & ({ variant?: 'default'; trigger?: Snippet } | { variant: 'icon'; trigger: Snippet });

	let {
		'aria-label': ariaLabel,
		options,
		value,
		onValueChange,
		class: className,
		variant = 'default',
		trigger
	}: Props = $props();

	const items = $derived(options.map(({ value, label }) => ({ value, label })));

	function handleValueChange(next: string | null) {
		const option = options.find((candidate) => candidate.value === next);
		if (option) onValueChange(option.value);
	}
</script>

<Select {items} {value} onValueChange={handleValueChange}>
	<SelectTrigger
		aria-label={ariaLabel}
		class={[triggerBaseClass, triggerVariantClasses[variant], className]}
	>
		{#if trigger}
			{@render trigger()}
		{:else}
			<SelectValue />
		{/if}
	</SelectTrigger>
	<SelectContent
		align="end"
		sideOffset={8}
		class="rounded-sm border-outline bg-surface-container font-mono text-mono-md text-on-surface-container"
	>
		{#each options as { value, label, icon: Icon } (value)}
			<SelectItem {value} {label} class="data-highlighted:bg-surface-container-high">
				{#if Icon}
					<SelectItemIcon><Icon class="size-4" /></SelectItemIcon>
				{/if}
				{label}
				<SelectItemIndicator class="ms-auto" />
			</SelectItem>
		{/each}
	</SelectContent>
</Select>
