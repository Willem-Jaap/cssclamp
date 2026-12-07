'use client';

import { useState } from 'react';

import { contentCard } from '~/app/how-to-determine-spacing/examples';
import { SpacingDiagram } from '~/app/how-to-determine-spacing/spacing-diagram';
import { SpacingFigure } from '~/app/how-to-determine-spacing/spacing-figure';

const selectClass =
    'min-h-9 rounded-md border border-line bg-white px-2 text-sm text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400';

export const ContentCardDemo = () => {
    const [size, setSize] = useState(16);
    const [lines, setLines] = useState(2);
    const [pair, setPair] = useState(false);

    return (
        <SpacingFigure title="Content card">
            <div className="flex flex-wrap gap-x-4 gap-y-2 border-b border-line px-3 py-3 sm:px-4">
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Body font size
                    <select
                        className={selectClass}
                        value={size}
                        onChange={event => {
                            setSize(Number(event.target.value));
                        }}>
                        {[14, 16, 18].map(option => (
                            <option key={option} value={option}>
                                {option}px
                            </option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Body lines
                    <select
                        className={selectClass}
                        value={lines}
                        onChange={event => {
                            setLines(Number(event.target.value));
                        }}>
                        {[1, 2, 3].map(option => (
                            <option key={option}>{option}</option>
                        ))}
                    </select>
                </label>
                <label className="flex flex-col gap-1 text-sm text-neutral-700">
                    Body relationship
                    <select
                        className={selectClass}
                        value={pair ? 'pair' : 'block'}
                        onChange={event => {
                            setPair(event.target.value === 'pair');
                        }}>
                        <option value="pair">Paired text</option>
                        <option value="block">Separate block</option>
                    </select>
                </label>
            </div>
            <SpacingDiagram
                box={contentCard(size, lines, pair)}
                caption="The subtitle stays paired with the title. Change the body’s type size, line count or relationship to the subtitle to see how those choices affect the spacing."
                live
            />
        </SpacingFigure>
    );
};
