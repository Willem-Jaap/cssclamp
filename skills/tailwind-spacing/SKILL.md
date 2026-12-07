---
name: tailwind-spacing
description: Generate fluid spacing scales and responsive padding, margin and gaps in Tailwind CSS. Use when asked for Tailwind clamp() spacing, fluid gutters, a named spacing scale with adjacent pairs such as s-m, Tailwind v4 @theme spacing tokens, Tailwind v3 theme.extend.spacing, or spacing that scales with a container using cqi.
---

# Tailwind fluid spacing

Use the project's existing spacing names and design widths where possible. Use
a named token for a shared value and an arbitrary class for a one-off. Keep
breakpoint variants for changes in layout, such as a grid changing columns.

## Generate a scale

Run the script relative to this skill's directory. It uses the same linear
interpolation and three-decimal rounding as the `css-clamp` calculator.

```bash
node scripts/tailwind-spacing.mjs --min-base 16 --max-base 20 --ratio 1.25 --format v4
```

- The base sizes define `s` at the two widths. Each step from `3xs` to `3xl`
  multiplies both sizes by the ratio. Below `s`, divide by the ratio for each step.
- An adjacent pair such as `s-m` starts at the narrow `s` size and ends at the wide
  `m` size. Use it where spacing needs to grow more, such as a page gutter.
- The width range defaults to 360px to 1440px. Set `--min-width` and `--max-width`
  to the design widths. Base sizes and widths accept px or rem. Bare lengths
  are px, and `--root` sets the conversion reference (default 16px).
- Use `--format v4` for `@theme`, `--format v3` for a `spacing` object entry, or
  `--format css` for custom properties in `:root`. Keep the steps the design uses.

## Apply the values

In Tailwind CSS v4, place the generated `@theme` block in the stylesheet that
imports Tailwind. For example, the default `s-m` token gives you `px-fluid-s-m`,
`gap-fluid-s-m` and `m-fluid-s-m`.

```css
@import 'tailwindcss';

@theme {
    --spacing-fluid-s-m: clamp(1rem, 0.813rem + 0.833vw, 1.563rem);
}
```

Leave v4's `--spacing` base alone when adding named steps. Numeric utilities
such as `p-4` typically compute `calc(var(--spacing) * 4)`, so changing the
base affects existing padding, gaps and sizing. A named token like
`--spacing-fluid-s-m` supplies its own length.

Keep the `fluid-` prefix. In v4, sizing utilities such as `w-*` and `max-w-*`
look up `--spacing-*` before `--container-*`, so an unprefixed `--spacing-xs`,
`--spacing-2xl` or `--spacing-3xl` would silently turn `max-w-2xl` into a
spacing value. The prefix also keeps the steps clear of v3 names like `xs`.

In Tailwind CSS v3, merge the generated entries into `theme.extend.spacing` in
the existing `tailwind.config.js`. This adds the same named utilities alongside
the defaults.

```js
// Inside theme.extend
spacing: {
    'fluid-s-m': 'clamp(1rem, 0.813rem + 0.833vw, 1.563rem)',
},
```

For a one-off in either version, write the full class without literal spaces,
for example `p-[clamp(1rem,0.813rem+0.833vw,1.563rem)]`. Tailwind restores the
spaces around the arithmetic operator in the generated CSS.

## Scale a component with its container

Use `--unit cqi` and pass the **container** widths to the script, for example
`--min-width 320 --max-width 800`. Apply the value to a child of an inline-size
container. In v4 use `@container` on the parent. In v3 use an arbitrary property
such as `[container-type:inline-size]` on the parent.

```html
<div class="@container">
    <article class="p-[clamp(1rem,0.625rem+1.875cqi,1.563rem)]">Card content</article>
</div>
```

## Check the layout at larger text sizes

Keep the bounds and the intercept in rem so they respond to the browser's font
size setting. Let the root font size follow the user's preference. Check the
layout at narrow and wide sizes, at 200% zoom and with a larger default font.
Adjust gaps or padding if they crowd the content, and let the layout wrap.

Guide and examples are at <https://cssclamp.com/tailwind-fluid-spacing>.
