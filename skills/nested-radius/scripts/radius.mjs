// Keep this module in sync with src/utils/radius.ts.
const radiusScale = [
    ['rounded-none', 0],
    ['rounded-xs', 0.125],
    ['rounded-sm', 0.25],
    ['rounded-md', 0.375],
    ['rounded-lg', 0.5],
    ['rounded-xl', 0.75],
    ['rounded-2xl', 1],
    ['rounded-3xl', 1.5],
    ['rounded-4xl', 2],
];

export const innerRadius = (outer, inset) => Math.max(0, outer - inset);
export const outerRadius = (inner, inset) => inner + inset;
export const boxInset = ({ padding = 0, border = 0 }) => padding + border;

export const formatRadius = value => String(Number(value.toFixed(6)));

export const describeRadius = (px, root = 16) => {
    let nearestClass = 'rounded-full';
    let nearestPx = 9999;

    // Full is a shape utility. Only suggest it when explicitly represented by 9999px.
    if (px !== 9999) {
        nearestClass = 'rounded-none';
        nearestPx = 0;

        for (const [candidate, rem] of radiusScale) {
            const length = rem * root;
            if (Math.abs(length - px) < Math.abs(nearestPx - px)) {
                nearestClass = candidate;
                nearestPx = length;
            }
        }
    }

    const difference = Math.abs(nearestPx - px);
    const exact = `rounded-[${formatRadius(px)}px]`;

    return {
        px,
        rem: px / root,
        nearestClass,
        nearestPx,
        difference,
        className: difference > 1 ? exact : nearestClass,
    };
};

export const solveRadius = (box, root = 16, radius = box.radius ?? 0) => {
    const inset = boxInset(box);

    return {
        id: box.id,
        inset,
        radius: describeRadius(radius, root),
        children: (box.children ?? []).map(child =>
            solveRadius(child, root, child.radius ?? innerRadius(radius, inset)),
        ),
    };
};
