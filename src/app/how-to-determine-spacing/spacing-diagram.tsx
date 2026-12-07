import { Fragment, type CSSProperties, type ReactNode } from 'react';

import type { SpacingResult, SpacingValue } from '~/utils/spacing';

import {
    rootSize,
    solveExample,
    type ExampleBox,
    type ExampleText,
} from '~/app/how-to-determine-spacing/examples';
import styles from '~/app/how-to-determine-spacing/spacing-preview.module.css';

const length = (px: number) => `${px / rootSize}rem`;
const label = (name: string, value: SpacingValue) => `${name}-${value.step} · ${value.px}px`;

interface LayoutProps {
    row: boolean;
    items: ReactNode[];
    gaps: SpacingValue[];
}

const Layout = ({ row, items, gaps }: LayoutProps) => {
    const gap = gaps.at(-1);
    if (!gap) return items[0];

    // Wrap the leading items when they have a different gap so each group uses CSS gap.
    const split = gaps.findLastIndex(value => value.px !== gap.px) + 1;
    const displayedItems = split
        ? [
              <Layout
                  key="leading"
                  row={row}
                  items={items.slice(0, split + 1)}
                  gaps={gaps.slice(0, split)}
              />,
              ...items.slice(split + 1),
          ]
        : items;

    return (
        <div className={row ? styles.row : styles.stack} style={{ gap: length(gap.px) }}>
            {displayedItems.map((item, index) => (
                <div className={styles.slot} key={index}>
                    {index > 0 && gap.px > 0 && (
                        <span
                            className={styles.gap}
                            aria-hidden
                            style={{ '--band': length(gap.px) } as CSSProperties}>
                            <span className={styles.tag}>{label(row ? 'gap-x' : 'gap', gap)}</span>
                        </span>
                    )}
                    {item}
                </div>
            ))}
        </div>
    );
};

const SampleText = ({ text, size, emphasis, status, lines }: ExampleText) => (
    <p
        className={emphasis ? 'font-semibold text-neutral-950' : 'text-neutral-700'}
        data-sample-lines={lines}
        style={{ fontSize: length(size), lineHeight: 1.25 }}>
        {text.split('\n').map((line, index) => (
            <Fragment key={line}>
                {index > 0 && <br />}
                {line}
            </Fragment>
        ))}
        {status && <span className={styles.status}>{status}</span>}
    </p>
);

const SampleBox = ({ box, result }: { box: ExampleBox; result: SpacingResult }) => {
    const { padding, row, gaps, children } = result;
    let childIndex = 0;
    const items = box.children.map(child =>
        'children' in child ? (
            <SampleBox key={child.id} box={child} result={children[childIndex++]} />
        ) : (
            <SampleText key={child.text} {...child} />
        ),
    );
    const layout = <Layout row={row} items={items} gaps={gaps} />;

    return padding ? (
        <div className={styles.surface} style={{ '--inset': length(padding.px) } as CSSProperties}>
            {padding.px > 0 && (
                <div className={styles.padding} aria-hidden>
                    <span className={styles.tag}>{label('p', padding)}</span>
                </div>
            )}
            {layout}
        </div>
    ) : (
        layout
    );
};

const measures = ({
    id,
    row,
    padding,
    gaps,
    children,
}: SpacingResult): { name: string; value: string }[] => [
    { name: `${id} padding`, value: padding ? label('p', padding) : 'No padding' },
    ...gaps.map(({ between, ...gap }) => ({
        name: between.replaceAll('"', '').replaceAll('\\n', ' ').replace(' → ', ' to '),
        value: label(row ? 'gap-x' : 'gap', gap),
    })),
    ...children.flatMap(measures),
];

interface Props {
    box: ExampleBox;
    caption: ReactNode;
    live?: boolean;
}

export const SpacingDiagram = ({ box, caption, live }: Props) => {
    const result = solveExample(box);

    return (
        <>
            <div className={styles.stage}>
                <div className="mx-auto w-full max-w-sm">
                    <SampleBox box={box} result={result} />
                </div>
            </div>
            <figcaption className="border-t border-line px-3 py-3 text-sm text-neutral-700 sm:px-4">
                <p>{caption}</p>
                <dl
                    className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2"
                    aria-live={live ? 'polite' : undefined}>
                    {measures(result).map(({ name, value }) => (
                        <div
                            key={name}
                            className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                            <dt>{name}</dt>
                            <dd className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs whitespace-nowrap text-neutral-950">
                                {value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </figcaption>
        </>
    );
};
