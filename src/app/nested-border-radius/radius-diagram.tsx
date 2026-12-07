import type { ReactNode } from 'react';

import { formatRadius, solveRadius, type RadiusBox, type RadiusResult } from '~/utils/radius';

import styles from '~/app/nested-border-radius/radius-preview.module.css';

const px = (value: number) => `${formatRadius(value)}px`;

const cornerChain = (box: RadiusResult, offset = 0, inset = 0): Corner[] => [
    { id: box.id, radius: box.radius, offset, inset },
    ...box.children.flatMap(child => cornerChain(child, offset + box.inset, box.inset)),
];

interface Corner {
    id: string;
    radius: RadiusResult['radius'];
    offset: number;
    inset: number;
}

const CornerOverlay = ({ corners }: { corners: Corner[] }) => {
    const extent = Math.max(...corners.map(({ offset, radius }) => offset + radius.px));
    const rulerY = extent + 7;
    const size = rulerY + 4;

    return (
        <svg
            aria-hidden="true"
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className={styles.overlay}>
            {corners.map(({ id, radius, offset, inset }, index) => {
                const end = offset + radius.px;
                const start = offset - inset;

                return (
                    <g key={id} className={styles.measure} data-level={index}>
                        {radius.px ? (
                            <>
                                <path
                                    className={styles.arc}
                                    d={`M ${offset} ${end} A ${radius.px} ${radius.px} 0 0 1 ${end} ${offset}`}
                                />
                                <path
                                    className={styles.guide}
                                    d={`M ${offset} ${end} H ${end} V ${offset}`}
                                />
                                <circle cx={end} cy={end} r={2} className={styles.centre} />
                            </>
                        ) : (
                            <path
                                className={styles.arc}
                                d={`M ${offset} ${offset + 5} V ${offset} H ${offset + 5}`}
                            />
                        )}
                        {inset > 0 && (
                            <path
                                className={styles.ruler}
                                d={`M ${start} ${rulerY - 2} v 4 M ${start} ${rulerY} H ${offset} m 0 -2 v 4`}
                            />
                        )}
                    </g>
                );
            })}
        </svg>
    );
};

// Render the border box at its exact measured radius, even if a nearby token exists.
export const Surface = ({
    result,
    box,
    className,
    children,
}: {
    result: RadiusResult;
    box?: RadiusBox;
    className: string;
    children: ReactNode;
}) => (
    <div
        className={className}
        style={{
            borderRadius: px(result.radius.px),
            padding: box?.padding,
            borderWidth: box?.border,
        }}>
        {children}
    </div>
);

export const Specimen = ({
    result,
    title,
    clipped,
    live,
    children,
}: {
    result: RadiusResult;
    title?: string;
    clipped?: boolean;
    live?: boolean;
    children: ReactNode;
}) => {
    const corners = cornerChain(result);

    return (
        <div className={styles.specimen}>
            {title && <p className={styles.specimenTitle}>{title}</p>}
            <div className={styles.drawing}>
                {children}
                <CornerOverlay corners={corners} />
            </div>
            <dl className={styles.legend} aria-live={live ? 'polite' : undefined}>
                {corners.map(({ id, radius, inset }, index) => (
                    <div className={styles.measure} key={id} data-level={index}>
                        <dt>
                            <span className={styles.swatch} aria-hidden />
                            {id}
                        </dt>
                        <dd>
                            <span>{px(radius.px)}</span>{' '}
                            {clipped && index > 0 ? (
                                <code>parent clip</code>
                            ) : (
                                <code>{radius.className}</code>
                            )}
                            {index > 0 && <span className={styles.inset}>{px(inset)} inset</span>}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
};

export const RadiusPair = ({
    radius,
    padding,
    border,
    same = false,
    title,
    live,
}: {
    radius: number;
    padding: number;
    border: number;
    same?: boolean;
    title?: string;
    live?: boolean;
}) => {
    const box: RadiusBox = {
        id: 'Outer',
        radius,
        padding,
        border,
        children: [{ id: 'Inner', radius: same ? radius : undefined }],
    };
    const result = solveRadius(box);

    return (
        <Specimen result={result} title={title} live={live}>
            <Surface result={result} box={box} className={styles.surface}>
                <Surface result={result.children[0]} className={styles.sample}>
                    {live && <span className="font-medium">Preview</span>}
                </Surface>
            </Surface>
        </Specimen>
    );
};
