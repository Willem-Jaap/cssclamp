---
name: fix-spacing
description: Derive consistent padding and gaps from the content inside cards, dialogs, sections and other components. Use when asked to fix padding or inconsistent margins, when spacing looks off, when a card feels cramped, or when there is too much space between a title and description. Works with Tailwind CSS and plain CSS.
---

# Fix spacing

Use font sizes, rendered line counts and nested boxes to calculate padding and
gaps. Run the bundled Node script to snap each result to a spacing step. See the
[UI spacing guide](https://cssclamp.com/how-to-determine-spacing) for worked examples.

## Formula

| Term                 | Rule                                                                                                                                    | Default                                                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Box type size        | Average the font sizes across their lines. Count each child box as one line at its own average size.                                    |                                                                                                                             |
| Padding from content | `k × size × (1 + α × log₂(lines))`. Use at least one line in the logarithm.                                                             | `k = 0.75`, `α = 0.6`                                                                                                       |
| Padding around boxes | Take the larger of the content padding and `r ×` the largest child padding.                                                             | `r = 1.5`                                                                                                                   |
| Gap beside a box     | `g ×` the largest child padding in the group.                                                                                           | `g = 1.1`                                                                                                                   |
| Gap between texts    | `t ×` the font size **after** the gap `× (1 + β × log₂(lines))`. Use the combined lines on both sides minus one, with a minimum of one. | Pair `t = 0.25`, block `t = 1.5`, `β = 0.6`                                                                                 |
| Padding cap          | Limit padding before snapping and keep it within the cap.                                                                               | 48px                                                                                                                        |
| Spacing steps        | Snap to the nearest step. At a midpoint, use the smaller step.                                                                          | Tailwind steps: 0, 0.5 to 3.5 in half steps, 4 to 12 in whole steps, then 14, 16, 20 and 24. Plain CSS uses the same steps. |

Mark the second text of a **pair** with `"pair": true`. Examples include a
heading and subheading, a label and value, or a figure and caption. Use the
looser block gap between separate passages.

A group with `"surface": false` gets gaps only and passes its largest child
padding up to its enclosing box. Each sibling computes its own padding.

## Scope

Use this for content boxes such as cards, panels, dialog bodies, empty states
and list rows. Leave fixed-height controls, insets set by the page layout,
widths and deliberate spacing exceptions alone.

## Workflow

1. **Read the target.** Identify content boxes, text runs, paired text and
   groups without a surface.
2. **Map font sizes to px.** The default Tailwind scale at a 16px root is
   `text-xs` 12, `text-sm` 14, `text-base` 16, `text-lg` 18, `text-xl` 20,
   `text-2xl` 24, `text-3xl` 30, `text-4xl` 36, `text-5xl` 48,
   `text-6xl` 60, `text-7xl` 72, `text-8xl` 96 and `text-9xl` 128.
   Read the project's `--text-*` tokens or Tailwind v3 `theme.fontSize`
   when customised. For plain CSS or fluid type, use the computed font size
   at the width you are checking.
3. **Count rendered lines** at the component's actual width, using the
   running app or a screenshot. Set `lines` when you can measure it. With
   only `text`, the script estimates one line per eight words with a minimum
   of one. Note estimates in your report.
4. **Write a JSON tree** in display order. Each box has an `id` and
   `children`. Set `"row": true` for horizontal gaps and
   `"surface": false` for a group without its own padded surface.

    ```json
    {
        "id": "stat-card",
        "children": [
            { "text": "Seats used", "size": 12, "lines": 1 },
            { "text": "8 of 10", "size": 24, "lines": 1, "pair": true }
        ]
    }
    ```

5. **Run the script** from the installed skill directory. It takes a JSON file
   or reads stdin when you omit the file or pass `-`.

    ```bash
    node scripts/fix-spacing.mjs tree.json
    node scripts/fix-spacing.mjs --format rem < tree.json
    ```

    The default `--format tailwind` prints classes such as `p-5` and
    `gap-1.5`. For a custom Tailwind v4 base, pass its computed value with
    `--unit 5px` or its rem value with `--unit 0.3125rem`. Use `--format px`
    or `--format rem` for the same steps as plain CSS lengths. Rem conversion uses a 16px
    root by default. Pass `--root` in px if the project uses a different root.

6. **Compare and apply.** Compare current padding and gaps with the output.
   A difference of one scale step or less is noise unless exact values were
   requested. Use padding on the box and `gap` on its flex or grid parent.
   Move spacing from child margins into parent gaps. Where calculated gaps
   differ, wrap related items and set a gap on each group. Use scale values
   throughout. Avoid arbitrary Tailwind values and keep intentional per-side
   padding.
7. **Check visually and report.** Check the result at its real width with
   sparse and dense content where both occur. Report a short table with the
   box or gap, its previous value, its new value and the reason.

## When the formula and the eye disagree

Recheck the line counts, pair labels and surfaces first. If the tree matches
the layout and the result still feels off, explain which term is driving it.
Discuss any change to the shared constants and try it with an override such
as `--params '{"k":0.8}'` before applying it.

For fluid outer padding on a section, run the tree at the narrow and wide
type sizes and line counts. Use the `css-clamp` skill to interpolate between
the two padding results. In Tailwind, keep shared fluid tokens under the
`fluid-*` prefix used by the `tailwind-spacing` skill.
