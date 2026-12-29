# Blog

Each post is a folder in `src/lib/content/blog/`. The folder name is the URL slug, always in English, and each file is one language:

```text
src/lib/content/blog/
  my-post/          -> /blog/my-post
    es.md
    en.md           (optional)
    pt-BR.md        (optional)
    captura.png     (optional)
```

A reader whose language is missing gets the `es` version with a notice. Use the same `date` in every language.

## Frontmatter

```yaml
---
title: 'Título del post'
description: 'Una o dos frases. Se usa en la tarjeta, el SEO y las redes.'
topics: ['Claude Code', 'Testing']
date: 2026-12-25
draft: true
---
```

All fields are required except `draft`. `topics` is a list with at least one entry. A missing or invalid field fails the build. Quote any text that contains `: `.

Drafts show up in `pnpm dev` only. Remove `draft` to publish. The post then appears on the home page and in the sitemap.

## Writing

- The title comes from the frontmatter: start the body at `##`.
- Name the language of each code fence (` ```ts `) to highlight it.
- Images next to the post work as `![Texto alternativo](./captura.png)`.
- mdsvex compiles posts as Svelte, so you can import components in a `<script>`. Outside code, escape literal `{` and `<` as `\{` and `\<`.
- Write links as `[texto](url)`. Bare URLs aren't linked.
