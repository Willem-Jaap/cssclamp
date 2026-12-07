#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';

import { snapToSpacing, solve, spacingDefaults } from './spacing.mjs';

const usage = `Usage: node scripts/fix-spacing.mjs [tree.json|-] [options]

Read a box tree from a JSON file or stdin. See SKILL.md for the formula.

  Box:  { "id": "card", "children": [...] }
        "surface": false gives a group gaps only. "row": true sets horizontal gaps.
  Text: { "text": "Seats", "size": 12 } or { "lines": 2, "size": 16 }
        Set "pair": true if this text belongs with the text before it.

  --format <tailwind|px|rem>  Tailwind classes (default) or CSS on a 4px grid
  --unit <length>            Tailwind spacing base (default 0.25rem)
  --root <px>                Root font size for rem conversion (default 16)
  --params <json>            Override k, alpha, nesting, gapRatio, tight, loose, beta or cap
  --help                     Show usage

The Tailwind base accepts px or rem. Bare lengths are px.`;

const toPx = (value, root) => {
    const match = /^(\d*\.?\d+)(px|rem)?$/.exec(value);
    const size = match && Number(match[1]) * (match[2] === 'rem' ? root : 1);

    if (!Number.isFinite(size) || size <= 0) {
        throw new Error('--unit must be a positive length in px or rem.');
    }

    return size;
};

const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isPositive = value => Number.isFinite(value) && value > 0;

const readParams = json => {
    const overrides = JSON.parse(json);
    if (!isObject(overrides)) throw new Error('--params must be a JSON object.');

    for (const [key, value] of Object.entries(overrides)) {
        if (!Object.hasOwn(spacingDefaults, key) || !Number.isFinite(value) || value < 0) {
            throw new Error(
                `Invalid parameter "${key}". Use a supported key and a non-negative number.`,
            );
        }
    }

    return { ...spacingDefaults, ...overrides };
};

const validateBox = (box, path) => {
    if (
        !isObject(box) ||
        typeof box.id !== 'string' ||
        !box.id.trim() ||
        !Array.isArray(box.children)
    ) {
        throw new Error(`${path} must have an id and an array of children.`);
    }
    for (const flag of ['surface', 'row']) {
        if (flag in box && typeof box[flag] !== 'boolean') {
            throw new Error(`${path}.${flag} must be a boolean.`);
        }
    }
    box.children.forEach((child, index) => {
        const location = `${path}.children[${index}]`;
        if (!isObject(child)) throw new Error(`${location} must be a box or a text object.`);
        if ('children' in child || 'id' in child) {
            validateBox(child, location);
            return;
        }
        if (
            !isPositive(child.size) ||
            ('lines' in child && !isPositive(child.lines)) ||
            ('text' in child && typeof child.text !== 'string') ||
            ('pair' in child && typeof child.pair !== 'boolean')
        ) {
            throw new Error(
                `${location} needs a positive size. Supply a string for text, a positive number for lines and a boolean for pair.`,
            );
        }
    });
};

const length = (px, format, root) =>
    format === 'rem' ? `${Number((px / root).toFixed(6))}rem` : `${Number(px.toFixed(6))}px`;

const print = (result, format, root, depth = 0) => {
    const indent = '  '.repeat(depth);
    const tailwind = format === 'tailwind';
    const pad = result.padding;
    const padding = pad
        ? tailwind
            ? `p-${pad.step}  (${length(pad.px, 'px', root)})`
            : `padding: ${length(pad.px, format, root)}`
        : 'no surface: gaps only';
    console.log(`${indent}${result.id}: ${padding}`);

    for (const gap of result.gaps) {
        const label = tailwind
            ? `${result.row ? 'gap-x' : 'gap'}-${gap.step}  ${length(gap.px, 'px', root)}`
            : `${result.row ? 'column-gap' : 'gap'}: ${length(gap.px, format, root)}`;
        console.log(`${indent}  ${label}  ${gap.between}`);
    }

    for (const child of result.children) print(child, format, root, depth + 1);
};

const main = () => {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: {
            format: { type: 'string', default: 'tailwind' },
            unit: { type: 'string', default: '0.25rem' },
            root: { type: 'string', default: '16' },
            params: { type: 'string', default: '{}' },
            help: { type: 'boolean' },
        },
    });

    if (values.help) {
        console.log(usage);
        return;
    }

    const { format } = values;
    if (!['tailwind', 'px', 'rem'].includes(format)) {
        throw new Error('--format must be tailwind, px or rem.');
    }
    if (positionals.length > 1) throw new Error('Provide one JSON file or pipe JSON to stdin.');

    const root = Number(values.root);
    if (!isPositive(root)) throw new Error('--root must be a positive number.');

    const tailwind = format === 'tailwind';
    const unit = tailwind ? toPx(values.unit, root) : 4;
    const params = readParams(values.params);
    const file = positionals[0];
    const tree = JSON.parse(readFileSync(file && file !== '-' ? file : 0, 'utf8'));
    validateBox(tree, 'The root box');

    const snap = (px, cap) => snapToSpacing(px, unit, tailwind, cap);
    print(solve(tree, params, snap), format, root);
};

try {
    main();
} catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
}
