<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { Timeline } from '@ui-sdk/svelte/timeline';

	let { class: className, ...rest }: ComponentProps<typeof Timeline> = $props();
</script>

<Timeline {...rest} class={['flex flex-col', className]} />
