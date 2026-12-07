#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

import { boxInset, formatRadius, outerRadius, solveRadius } from './radius.mjs';

const usage = `Usage: node scripts/nested-radius.mjs [tree.json|-] [options]

Read a box tree from a JSON file or stdin. Lengths are measured in px.
Each box needs an id. Set the root radius and each parent's padding and border.
Omitted padding and border are zero. Omit a child radius to calculate it.
An explicit child radius anchors the next calculation to that measured value.

  --reverse                 Set the root radius from innerRadius plus padding and border
  --format <tailwind|css>   Suggested Tailwind v4 class (default) or exact CSS declaration
  --root <px>               Root font size for rem and Tailwind conversions (default 16)
  --help                    Show usage

Use a measured radius for nested pills. Use 9999 only to label an explicit full radius.`;

const validateBox = (box, path) => {
    if (!box || typeof box.id !== 'string' || !box.id.trim()) {
        throw new Error(`${path} must have a non-empty id.`);
    }

    for (const field of ['radius', 'padding', 'border', 'innerRadius']) {
        if (field in box && (!Number.isFinite(box[field]) || box[field] < 0)) {
            throw new Error(`${path}.${field} must be a non-negative number in px.`);
        }
    }

    if ('children' in box && !Array.isArray(box.children)) {
        throw new Error(`${path}.children must be an array.`);
    }

    box.children?.forEach((child, index) => {
        validateBox(child, `${path}.children[${index}]`);
    });
};

const print = ({ id, radius, children }, format, depth = 0) => {
    const { px, rem, className, nearestClass, nearestPx, difference } = radius;
    const length = `${formatRadius(px)}px`;
    const suggestion = format === 'css' ? `border-radius: ${length};` : className;
    const nearest = `nearest ${nearestClass} at ${formatRadius(nearestPx)}px`;
    const note =
        difference > 1
            ? ` · ${nearest}, off by ${formatRadius(difference)}px`
            : format === 'css' || difference > 0
              ? ` · ${nearest}`
              : '';

    console.log(
        `${'  '.repeat(depth)}${id}: ${length} / ${formatRadius(rem)}rem · ${suggestion}${note}`,
    );
    children.forEach(child => {
        print(child, format, depth + 1);
    });
};

const main = () => {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            format: { type: 'string', default: 'tailwind' },
            root: { type: 'string', default: '16' },
            reverse: { type: 'boolean' },
            help: { type: 'boolean' },
        },
    });

    if (values.help) {
        console.log(usage);
        return;
    }

    if (!['tailwind', 'css'].includes(values.format)) {
        throw new Error('--format must be tailwind or css.');
    }
    if (positionals.length > 1) throw new Error('Provide one JSON file or pipe JSON to stdin.');

    const root = Number(values.root);
    if (!Number.isFinite(root) || root <= 0) throw new Error('--root must be a positive number.');

    const file = positionals[0];
    const tree = JSON.parse(readFileSync(file && file !== '-' ? file : 0, 'utf8'));
    validateBox(tree, 'The root box');

    const field = values.reverse ? 'innerRadius' : 'radius';
    if (!(field in tree)) throw new Error(`The root box needs ${field}.`);

    const radius = values.reverse ? outerRadius(tree.innerRadius, boxInset(tree)) : tree.radius;
    print(solveRadius(tree, root, radius), values.format);
};

try {
    main();
} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
}
