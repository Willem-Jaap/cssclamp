# CSS Clamp

Generate fluid CSS `clamp()` values for typography and spacing, with a live preview at any screen width. Output as plain CSS or Tailwind CSS.

**[cssclamp.com](https://cssclamp.com)**

## Tools

- [Clamp generator](https://cssclamp.com): font sizes, padding, margin and gaps
- [Fluid type scale generator](https://cssclamp.com/fluid-type-scale-generator): a whole type scale from one base size and ratio
- [Tailwind CSS clamp generator](https://cssclamp.com/tailwind-clamp-generator): `@theme` tokens, `tailwind.config.js` entries or arbitrary value classes
- [Line height](https://cssclamp.com/line-height-clamp-generator), [gap](https://cssclamp.com/gap-clamp-generator) and [border radius](https://cssclamp.com/border-radius-clamp-generator) generators
- [px to rem converter](https://cssclamp.com/px-to-rem-converter)

Guides on [how clamp() works](https://cssclamp.com/guide), [the maths behind it](https://cssclamp.com/deepdive), [Tailwind CSS](https://cssclamp.com/tailwind), [accessibility](https://cssclamp.com/fluid-typography-accessibility) and more are on the site.

## Agent skills

- [`css-clamp`](skills/css-clamp/SKILL.md) calculates fluid `clamp()` values for typography, spacing and layout.
- [`tailwind-spacing`](skills/tailwind-spacing/SKILL.md) generates fluid spacing scales for Tailwind CSS v4 and v3, with named steps and pairs such as `s-m`.
- [`fix-spacing`](skills/fix-spacing/SKILL.md) calculates padding and gaps from the content in each box, with Tailwind or plain CSS output. See the [UI spacing guide](https://cssclamp.com/how-to-determine-spacing) for worked examples.
- [`nested-radius`](skills/nested-radius/SKILL.md) calculates concentric corners from the outer radius and inset, with CSS and Tailwind output. Try the [nested border radius guide](https://cssclamp.com/nested-border-radius) for visual examples.

Install the skills for Claude Code, Codex, Cursor and other agents with the [skills CLI](https://skills.sh).

```bash
npx skills add Willem-Jaap/cssclamp
```

You can also install the CSS Clamp plugin from the Claude Code marketplace.

```
/plugin marketplace add Willem-Jaap/cssclamp
/plugin install css-clamp@cssclamp
```

Try asking “Make the h1 fluid from 36px to 64px” or “Fix the padding in these stat cards.” Find more examples on the [agent skills page](https://cssclamp.com/agent-skills).

## Development

```bash
pnpm install
pnpm dev
```

Built with Next.js, React and Tailwind CSS.

## License

[MIT](LICENSE)
