---
name: nested-radius
description: Calculate or fix nested border radius in CSS and Tailwind. Use when an inner radius looks wrong, corners don't line up, rounded surfaces need concentric corners, or the user asks for the radius of a button inside a card, a radius for an image inside a card, or an outer radius for a wrapper.
---

# Nested border radius

Use the distance between the two border-box edges to keep rounded corners centred on the same point. With a directly nested child, that inset is the parent's padding plus its border width. A child margin or layout offset can change the measured inset.

| Situation                                              | Rule                                                                                                                                                                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Child inside a rounded parent                          | `inner = max(0, outer − inset)`                                                                                                                                                                                    |
| Wrapper around an existing child                       | `outer = inner + inset`                                                                                                                                                                                            |
| Different insets on opposite sides                     | Work corner by corner using the two adjacent edges                                                                                                                                                                 |
| Different horizontal and vertical insets at one corner | Subtract each inset from the corresponding outer radius and floor each at zero. Use elliptical radii when both axes stay positive. For a single practical value, subtract the smaller inset and check it visually. |
| More than two layers                                   | Repeat from the radius actually applied to each parent                                                                                                                                                             |
| Inset reaches the outer radius                         | Use a square inner corner. Use a small minimum only if the design calls for visible rounding and accept the shifted centre.                                                                                        |
| Flush image clipped by a parent                        | Use the parent's `overflow: hidden` to shape the flush edge                                                                                                                                                        |
| Padded image with a visible edge                       | Calculate and apply the image's own radius                                                                                                                                                                         |
| Pill or circle                                         | Use the effective outer radius, usually half its height for a horizontal pill. Keep `rounded-full` if the inner shape should also be a pill or circle.                                                             |

For elliptical corners, `border-radius: rx / ry` applies the two axes to all corners when their insets match. Use individual properties such as `border-top-left-radius: 12px 16px` when the corners differ. CSS draws a square corner if either axis is zero. Percentages resolve against each box's own width and height, so measure the used radii before subtracting.

## What to leave alone

Keep intentional shapes such as avatars, status pills and brand marks. Leave existing layout padding, widths and hit areas in place unless the task also asks for layout changes. Apply this rule to adjacent edges meant to read as a single nested shape. Keep focus rings visible when adding overflow clipping.

## Workflow

1. **Read the target.** Find the components, the radius and spacing tokens, and any screenshot or running view the user provided. Check the project's Tailwind version.
2. **Find nested rounded boxes.** Trace the matching corners from the outside in. Identify which edges are clipped and which edges are drawn by the child itself.
3. **Measure radius and inset.** Read the outer radius, padding and border width. Include a child margin or other offset if it changes the border-box edge distance. Measure both axes on asymmetric layouts. If CSS scales overlapping corners down to fit, start from that used radius.
4. **Calculate.** Run the bundled script from this skill directory. It takes one tree from a JSON file or from stdin. Each node has an `id`. Set the root's radius and use numeric px lengths. Set a child's `radius` only if you intend to keep it. The next level uses that explicit value as its starting point.

    ```json
    {
        "id": "card",
        "radius": 16,
        "padding": 12,
        "border": 1,
        "children": [{ "id": "panel", "padding": 8, "children": [{ "id": "button" }] }]
    }
    ```

    ```bash
    node scripts/nested-radius.mjs tree.json
    node scripts/nested-radius.mjs --format css --root 18 < tree.json
    echo '{"id":"card","innerRadius":8,"padding":7,"border":1}' | node scripts/nested-radius.mjs --reverse
    ```

    The script models a uniform inset per box. For unequal insets, calculate each axis separately. The default `--format tailwind` uses the v4 rem scale from `rounded-xs` to `rounded-4xl`, plus `rounded-none`. Pass `--root` for a rem base other than 16px. The script labels an explicit 9999px as `rounded-full`. Supply the measured effective radius when calculating descendants of a pill.

5. **Compare and apply.** Use a project token only when it stays within about 1px of the result. If you snap a parent, recompute its descendants using the applied radius. For an exact value, use CSS, a Tailwind arbitrary value or a calculation with tokens. With fluid radii or padding, preserve the relationship in CSS.

    ```css
    border-radius: max(0px, calc(var(--radius-card) - var(--card-padding) - var(--card-border)));
    ```

    In Tailwind v4, use the project's `--radius-*` theme tokens. For a borderless parent with `rounded-xl p-2`, the child can use `rounded-[max(0px,calc(var(--radius-xl)_-_--spacing(2)))]`. Use existing spacing tokens or the `--spacing()` function. Follow the `fluid-*` naming convention if adding named fluid spacing tokens. In v3, read `theme.borderRadius` and `theme.spacing`, or use `rounded-[max(0px,calc(theme(borderRadius.xl)_-_theme(spacing.2)))]`. Include the parent's border width if it has one.

6. **Check visually and report.** Compare corners at the widths and states the user sees, including light and dark if both are supported. Report a table with the element, inset, previous radius, applied radius and reason.

See the [nested border radius guide](https://cssclamp.com/nested-border-radius) for rendered examples and an interactive calculator.
