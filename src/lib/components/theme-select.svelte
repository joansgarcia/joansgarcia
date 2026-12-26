<script lang="ts">
	import { usePreference } from '@ui-sdk/svelte/preferences';
	import { colorScheme } from '#lib/color-scheme.js';
	import Select, { type SelectOption } from '#lib/components/ui/select.svelte';
	import Computer from '#lib/icons/computer.svelte';
	import Moon from '#lib/icons/moon.svelte';
	import Sun from '#lib/icons/sun.svelte';
	import { m } from '#lib/paraglide/messages.js';

	const options: SelectOption<'light' | 'dark' | 'system'>[] = [
		{ value: 'light', label: m.theme_light(), icon: Sun },
		{ value: 'dark', label: m.theme_dark(), icon: Moon },
		{ value: 'system', label: m.theme_system(), icon: Computer }
	];

	const preference = usePreference(colorScheme);
</script>

<Select
	variant="icon"
	aria-label={m.nav_theme()}
	{options}
	value={preference.current.value}
	onValueChange={(next) => colorScheme.set(next)}
>
	{#snippet trigger()}
		<Sun class="hidden in-data-[color-scheme=light]:block" />
		<Moon
			class={[
				'in-data-[color-scheme=light]:hidden',
				'in-data-[color-scheme=system]:hidden'
			]}
		/>
		<Computer class="hidden in-data-[color-scheme=system]:block" />
	{/snippet}
</Select>
