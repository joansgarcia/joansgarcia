<script>
    import Button from "#lib/components/button.svelte";
    import { m } from "#lib/paraglide/messages.js";
</script>

<h1>{m.home_title()}</h1>
<p>{m.home_docs_before()} <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> {m.home_docs_after()}</p>

<Button>{m.home_action()}</Button>
