---
version: alpha
name: "Joan Garcia Design System"
description: "Minimalist developer portfolio design system fusing restrained Neon-Brutalism with a single red accent (#DA291C) and high-contrast dark/light surfaces."
---

## Overview

This is the design system of the joansgarcia project: a disciplined, high-contrast visual language for a minimalist developer portfolio. It pairs a single-column editorial rhythm with restrained Neon-Brutalism: razor-crisp 1px–2px hairline borders, sharp squared corners, and monospace metadata, anchored by a single primary red (`#DA291C`). The structure is brutalist; the interaction is quiet, with hover expressed only through opacity. Dark mode (`#0B0B0C`) is the default experience, with a full light-mode counterpart (`#F7F7F8`) toggled instantaneously.

## Colors

The palette is anchored by deep neutral canvases rather than pure black, letting crisp borders and `#DA291C` accents carry visual weight without halation.

- **Primary Red (`#DA291C`):** Used for primary accents, timeline markers, and key inline underlines.
- **Red Glow (`#FF3B2F`):** Used exclusively for hover states on red interactive text and links in dark mode. Light mode uses `light.primary-hover` (`#B91C1C`) instead.
- **Brutalist Yellow (`#FFE600`):** Used sparingly only for high-priority status tags (`updated`).

```yaml
colors:
  red-accent: "#DA291C"
  on-red-accent: "#FFFFFF"
  red-glow: "#FF3B2F"
  brutalist-yellow: "#FFE600"
  on-brutalist-yellow: "#111111"
  light:
    surface: "#F7F7F8"
    on-surface: "#0B0B0C"
    surface-container: "#FFFFFF"
    on-surface-container: "#0B0B0C"
    surface-container-high: "#EFEFF2"
    on-surface-container-high: "#0B0B0C"
    on-surface-variant: "#3F3F46"
    outline: "#D4D4D8"
    outline-strong: "#0B0B0C"
    primary: "#DA291C"
    primary-hover: "#B91C1C"
    on-primary: "#FFFFFF"
    primary-tint: "#FCE8E6"
    on-primary-tint: "#9E1B11"
  dark:
    surface: "#0B0B0C"
    on-surface: "#F4F4F5"
    surface-container: "#121215"
    on-surface-container: "#F4F4F5"
    surface-container-high: "#1A1A1F"
    on-surface-container-high: "#FFFFFF"
    on-surface-variant: "#A1A1AA"
    outline: "#26262B"
    outline-strong: "#DA291C"
    primary: "#DA291C"
    on-primary: "#FFFFFF"
    primary-tint: "#2B1211"
    on-primary-tint: "#FF8A80"
```

## Typography

**Geist Sans** (CSS family `Geist`) handles all display headings and body prose for clean scannability, while **Geist Mono** renders handles, dates, tech-stack chips, status tags, and metadata labels. No other typefaces are used.

```yaml
typography:
  headline-lg:
    fontFamily: "Geist"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Geist"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-xs:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

The layout uses a single-column centered container (`max-w-4xl` / `896px`) with generous vertical rhythm between sections (`48px`–`56px`) and compact internal card padding (`16px`–`20px`). On desktop (`>=768px`), project cards sit in a balanced 2-column grid with `16px` gutters; on mobile (`<768px`), all grids collapse to a single column.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 32px
  section: 48px
  page-x: 24px
```

## Elevation & Depth

No shadows of any kind, blur, or glassmorphism. Depth is communicated strictly through tonal surface steps (`surface` -> `surface-container`) paired with crisp `1px` hairline borders (`outline`). Depth never changes on hover: surfaces and borders stay exactly where they are.

## Shapes

Sharp, slightly squared corners reinforce the brutalist structure while keeping touch targets clean.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are minimal and functional: elements react through opacity, never through movement, shadows, or border changes. Transitions are short, with zero heavy animations or looping effects. Respects `prefers-reduced-motion`.

- **Neutral controls** (icon buttons, buttons with icon, selects, locale switch, header links, clickable cards and chips): text and icons rest at `70%` opacity of `on-surface` and reach `100%` on hover, on keyboard focus, and while their popup is open. The background and border don't change.
- **`button-primary`:** the label stays at `100%`. In dark mode the red fill drops to `80%` on hover. In light mode it moves to `light.primary-hover`, because a translucent red over a light surface would drop the white label below 4.5:1.
- **Selected and disabled** controls don't react to hover.

```yaml
motion:
  snap:
    duration: 100ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is direct, concise, and technical—written in plain developer language with zero marketing fluff. Dates, version tags, and stack labels use monospace formatting (`Geist Mono`) and `tabular-nums`. All UI strings support instant `ES` (default), `EN`, and `PT` (`pt-BR`) locale switching.

## Components

Tokens below describe the default dark theme. In light mode, swap each `colors.dark.*` reference for its `colors.light.*` counterpart. Borders follow **Elevation & Depth**, and hover states follow **Motion & Micro-interaction**.

- **Buttons:** `button-primary` is the solid red action. `button-icon` is a square, icon-only control for utilities such as the theme toggle, and needs an accessible label. `button-with-icon` pairs a leading icon with a label.
- **Cards:** `card-elevated` is a static container. `card-interactive` is fully clickable, and its content goes from `70%` to `100%` opacity on hover. `card-action` contains its own buttons or links, so only those controls react to hover.
- **Chips:** `chip-stack` is a static stack label. `chip-action` is clickable, `chip-with-icon` adds a leading icon to a stack label, and `chip-status` is the yellow `updated` tag. `chip-wip` is the red-tinted tag for work in progress, with a `primary` border.
- **Timeline:** Dated entries on a `1px` `outline` line, each marked with a square in `primary`. The date sits above the title in uppercase `mono-sm`, and linked names in the title use a red underline.
- **Article:** Post body in `body-lg`, `h2` in `headline-md` and `h3` in `title-md`. Links use a red underline. Code blocks sit on `surface-container` with a `1px` `outline` border, in `mono-md`, highlighted only with palette colors: keywords in `on-primary-tint`, comments and punctuation in `on-surface-variant`.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.dark.primary}"
    textColor: "{colors.dark.on-primary}"
    typography: "{typography.mono-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  button-icon:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface-container}"
    rounded: "{rounded.sm}"
    size: 40px
  button-with-icon:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface-container}"
    typography: "{typography.mono-md}"
    rounded: "{rounded.sm}"
    padding: "{spacing.md}"
  card-elevated:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface-container}"
    rounded: "{rounded.DEFAULT}"
    padding: "{spacing.xl}"
  card-interactive:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface-container}"
    rounded: "{rounded.DEFAULT}"
    padding: "{spacing.lg}"
  card-action:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface-container}"
    rounded: "{rounded.DEFAULT}"
    padding: "{spacing.lg}"
  chip-stack:
    backgroundColor: "{colors.dark.surface-container-high}"
    textColor: "{colors.dark.on-surface-variant}"
    typography: "{typography.mono-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  chip-action:
    backgroundColor: "{colors.dark.surface-container-high}"
    textColor: "{colors.dark.on-surface-container-high}"
    typography: "{typography.mono-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  chip-with-icon:
    backgroundColor: "{colors.dark.surface-container-high}"
    textColor: "{colors.dark.on-surface-variant}"
    typography: "{typography.mono-sm}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  chip-wip:
    backgroundColor: "{colors.dark.primary-tint}"
    textColor: "{colors.dark.on-primary-tint}"
    typography: "{typography.mono-xs}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
  chip-status:
    backgroundColor: "{colors.brutalist-yellow}"
    textColor: "{colors.on-brutalist-yellow}"
    typography: "{typography.mono-xs}"
    rounded: "{rounded.sm}"
    padding: "{spacing.xs}"
```

## Do's and Don'ts

- Do reserve red for accents and primary actions. Neutral surfaces carry the layout.
- Do express hover through opacity only.
- Do use `1px` borders and tonal steps to separate surfaces.
- Do set dates, versions, and stack labels in Geist Mono with `tabular-nums`.
- Do keep normal text at WCAG AA contrast (4.5:1) in both themes.
- Don't set small text in `#DA291C` on dark surfaces, where it falls below 4.5:1. Use `dark.on-primary-tint`, or neutral text with a red underline.
- Don't move, lift, or recolor the border of an element on hover.
- Don't use shadows (soft or hard offset), blur, gradients, or glassmorphism.
- Don't use yellow for anything other than `updated` status tags.
- Don't add looping or decorative animation.
- Don't hardcode UI strings in one language. Every string needs `ES`, `EN`, and `PT`.
