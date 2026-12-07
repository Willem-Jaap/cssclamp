#!/usr/bin/env node
import { parseArgs } from 'node:util';

import { formatClamp } from './format-clamp.mjs';

const usage = `Usage: node tailwind-spacing.mjs [options]

  --min-base <length>  Size of s at the narrow width (default 16px)
  --max-base <length>  Size of s at the wide width (default 20px)
  --min-width <length> Narrow viewport or container width (default 360px)
  --max-width <length> Wide viewport or container width (default 1440px)
  --ratio <number>     Multiplier between steps (default 1.25, greater than 1)
  --root <px>          Root font size used for conversion (default 16)
  --unit <vw|cqi>      Scale with the viewport or a container (default vw)
  --format <v4|v3|css> Output format (default v4)
  --help               Show usage

Lengths accept px or rem. Bare lengths are px.`;

const toPx = (value, root, flag) => {
    const match = /^(\d*\.?\d+)(px|rem)?$/.exec(value);
    const size = match && Number(match[1]) * (match[2] === 'rem' ? root : 1);

    if (!Number.isFinite(size) || size <= 0) {
        throw new Error(`--${flag} must be a positive length in px or rem.`);
    }

    return size;
};

const main = () => {
    const { values } = parseArgs({
        options: {
            'min-base': { type: 'string', default: '16' },
            'max-base': { type: 'string', default: '20' },
            'min-width': { type: 'string', default: '360' },
            'max-width': { type: 'string', default: '1440' },
            'ratio': { type: 'string', default: '1.25' },
            'root': { type: 'string', default: '16' },
            'unit': { type: 'string', default: 'vw' },
            'format': { type: 'string', default: 'v4' },
            'help': { type: 'boolean' },
        },
    });

    if (values.help) {
        console.log(usage);
        return;
    }

    const { unit, format } = values;
    const root = Number(values.root);
    const ratio = Number(values.ratio);

    if (!Number.isFinite(root) || root <= 0) {
        throw new Error('--root must be a positive number.');
    }

    if (!Number.isFinite(ratio) || ratio <= 1) {
        throw new Error('--ratio must be greater than 1.');
    }

    if (!['vw', 'cqi'].includes(unit)) {
        throw new Error('--unit must be vw or cqi.');
    }

    if (!['v4', 'v3', 'css'].includes(format)) {
        throw new Error('--format must be v4, v3 or css.');
    }

    const minBase = toPx(values['min-base'], root, 'min-base');
    const maxBase = toPx(values['max-base'], root, 'max-base');
    const minWidth = toPx(values['min-width'], root, 'min-width');
    const maxWidth = toPx(values['max-width'], root, 'max-width');

    if (maxBase < minBase || maxWidth <= minWidth) {
        throw new Error('Use max-base >= min-base and max-width > min-width.');
    }

    const names = ['3xs', '2xs', 'xs', 's', 'm', 'l', 'xl', '2xl', '3xl'];
    const steps = names.map((name, index) => {
        const factor = ratio ** (index - names.indexOf('s'));
        return { name, min: minBase * factor, max: maxBase * factor };
    });
    const pairs = steps.slice(1).map((wider, index) => {
        const narrower = steps[index];
        return { name: `${narrower.name}-${wider.name}`, min: narrower.min, max: wider.max };
    });

    const entries = [...steps, ...pairs].map(({ name, min, max }) => {
        const value = formatClamp(min, max, minWidth, maxWidth, { root, unit });
        if (/Infinity|NaN|\de[+-]/.test(value)) {
            throw new Error('The inputs produce values outside the supported numeric range.');
        }
        return [name, value];
    });

    if (format === 'v3') {
        const lines = entries.map(([name, value]) => `    'fluid-${name}': '${value}',`);
        console.log(['spacing: {', ...lines, '},'].join('\n'));
        return;
    }

    const selector = format === 'v4' ? '@theme' : ':root';
    const lines = entries.map(([name, value]) => `    --spacing-fluid-${name}: ${value};`);
    console.log([`${selector} {`, ...lines, '}'].join('\n'));
};

try {
    main();
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
}
