// Keep the copy in skills/tailwind-spacing/scripts in sync for standalone installs.
export const formatClamp = (minSize, maxSize, minWidth, maxWidth, { root, unit }) => {
    const round = value => parseFloat(value.toFixed(3));
    const rem = px => `${round(px / root)}rem`;

    const slope = (maxSize - minSize) / (maxWidth - minWidth);
    const intercept = minSize - slope * minWidth;
    const lower = Math.min(minSize, maxSize);
    const upper = Math.max(minSize, maxSize);

    const coefficient = round(slope * 100);
    const operator = coefficient < 0 ? '-' : '+';

    return `clamp(${rem(lower)}, ${rem(intercept)} ${operator} ${Math.abs(coefficient)}${unit}, ${rem(upper)})`;
};
