'use client';

import { useState, type ReactNode } from 'react';
import { LayersIcon } from 'lucide-react';

import styles from '~/app/how-to-determine-spacing/spacing-preview.module.css';

interface Props {
    title: string;
    children: ReactNode;
}

export const SpacingFigure = ({ title, children }: Props) => {
    const [overlay, setOverlay] = useState(true);

    return (
        <figure
            data-spacing-figure
            data-overlay={overlay}
            className="not-prose my-7 overflow-hidden rounded-xl border border-line">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2 sm:px-4">
                <h3 className="font-medium text-neutral-950">{title}</h3>
                <button
                    type="button"
                    aria-label={`Spacing overlay for ${title.toLowerCase()}`}
                    aria-pressed={overlay}
                    onClick={() => {
                        setOverlay(!overlay);
                    }}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-line px-2.5 text-sm font-medium text-neutral-700 hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
                    data-active={overlay}>
                    <LayersIcon size={15} aria-hidden />
                    Overlay{' '}
                    <span className={styles.toggleState} aria-hidden>
                        {overlay ? 'on' : 'off'}
                    </span>
                </button>
            </div>
            {children}
        </figure>
    );
};
