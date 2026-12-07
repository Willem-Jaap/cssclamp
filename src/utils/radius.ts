// Keep this module in sync with skills/nested-radius/scripts/radius.mjs.
export interface RadiusBox {
    id: string;
    radius?: number;
    padding?: number;
    border?: number;
    children?: RadiusBox[];
}

export interface RadiusValue {
    px: number;
    rem: number;
    nearestClass: string;
    nearestPx: number;
    difference: number;
    className: string;
}

export interface RadiusResult {
    id: string;
    inset: number;
    radius: RadiusValue;
    children: RadiusResult[];
}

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
] as const;

export const innerRadius = (outer: number, inset: number) => Math.max(0, outer - inset);
export const outerRadius = (inner: number, inset: number) => inner + inset;
export const boxInset = ({ padding = 0, border = 0 }: Pick<RadiusBox, 'padding' | 'border'>) =>
    padding + border;

export const formatRadius = (value: number) => String(Number(value.toFixed(6)));

export const describeRadius = (px: number, root = 16): RadiusValue => {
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

export const solveRadius = (box: RadiusBox, root = 16, radius = box.radius ?? 0): RadiusResult => {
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
