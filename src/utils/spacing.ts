// Keep this module in sync with skills/fix-spacing/scripts/spacing.mjs.
export interface TextRun {
    size: number;
    lines: number;
}

export interface SpacingText {
    size: number;
    lines?: number;
    text?: string;
    pair?: boolean;
}

export interface SpacingBox {
    id: string;
    children: (SpacingBox | SpacingText)[];
    surface?: boolean;
    row?: boolean;
}

export interface SpacingValue {
    step: number;
    px: number;
}

type SpacingParams = typeof spacingDefaults;
type Snap = (px: number, cap?: number) => SpacingValue;

export interface SpacingResult {
    id: string;
    row: boolean;
    padding: SpacingValue | null;
    reach: number;
    size: number;
    gaps: (SpacingValue & { between: string })[];
    children: SpacingResult[];
}

export const spacingDefaults = {
    k: 0.75,
    alpha: 0.6,
    nesting: 1.5,
    gapRatio: 1.1,
    tight: 0.25,
    loose: 1.5,
    beta: 0.6,
    cap: 48,
};

const tailwindSteps = [
    0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24,
];

export const snapToSpacing = (px: number, unit: number, cap = Infinity): SpacingValue => {
    let step = 0;
    for (const candidate of tailwindSteps) {
        const length = candidate * unit;
        if (length > cap) break;
        if (Math.abs(length - px) < Math.abs(step * unit - px)) step = candidate;
    }
    return { step, px: step * unit };
};

export const estimateLines = (text: string) =>
    Math.max(1, text.trim().split(/\s+/).filter(Boolean).length / 8);

export const typeSize = (runs: TextRun[]) => {
    const total = runs.reduce((sum, run) => sum + run.lines, 0);
    return total > 0 ? runs.reduce((sum, run) => sum + run.size * run.lines, 0) / total : 0;
};

export const boxPadding = (runs: TextRun[], childPaddings: number[], params = spacingDefaults) => {
    const lines = runs.reduce((sum, run) => sum + run.lines, 0);
    const fromContent =
        params.k * typeSize(runs) * (1 + params.alpha * Math.log2(Math.max(1, lines)));
    const fromChildren = Math.max(0, ...childPaddings) * params.nesting;
    return Math.min(Math.max(fromContent, fromChildren), params.cap);
};

export const boxGap = (childPaddings: number[], params = spacingDefaults) =>
    Math.max(0, ...childPaddings) * params.gapRatio;

export const textGap = (
    before: TextRun,
    after: TextRun,
    pair: boolean,
    params = spacingDefaults,
) => {
    const around = Math.max(1, before.lines + after.lines - 1);
    return (
        after.size * (pair ? params.tight : params.loose) * (1 + params.beta * Math.log2(around))
    );
};

const isBox = (node: SpacingBox | SpacingText): node is SpacingBox => 'children' in node;
const runOf = (node: SpacingText): TextRun => ({
    size: node.size,
    lines: node.lines ?? estimateLines(node.text ?? ''),
});
const nameOf = (node: SpacingBox | SpacingText) =>
    isBox(node) ? node.id : JSON.stringify(node.text ?? `${node.lines ?? 1} lines`);

export const solve = (box: SpacingBox, params: SpacingParams, snap: Snap): SpacingResult => {
    const boxes = box.children.filter(isBox).map(child => solve(child, params, snap));
    const childPaddings = boxes.map(child => child.reach);
    const runs = [
        ...box.children.filter((child): child is SpacingText => !isBox(child)).map(runOf),
        ...boxes.map(child => ({ size: child.size, lines: 1 })),
    ];

    const siblingGap = boxGap(childPaddings, params);
    const gaps = box.children.slice(1).map((after, index) => {
        const before = box.children[index];
        const gap =
            isBox(before) || isBox(after)
                ? siblingGap
                : textGap(runOf(before), runOf(after), Boolean(after.pair), params);

        return { between: `${nameOf(before)} → ${nameOf(after)}`, ...snap(gap) };
    });

    const surface = box.surface !== false;
    const padding = surface ? snap(boxPadding(runs, childPaddings, params), params.cap) : null;

    return {
        id: box.id,
        row: Boolean(box.row),
        padding,
        reach: padding ? padding.px : Math.max(0, ...childPaddings),
        size: typeSize(runs),
        gaps,
        children: boxes,
    };
};
