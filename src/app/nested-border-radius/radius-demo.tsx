'use client';

import { useState } from 'react';

import { OverlayFigure } from '~/components/content/overlay-figure';

import { RadiusPair } from '~/app/nested-border-radius/radius-diagram';
import styles from '~/app/nested-border-radius/radius-preview.module.css';

interface SliderProps {
    label: string;
    value: number;
    max: number;
    setValue: (value: number) => void;
}

const Slider = ({ label, value, max, setValue }: SliderProps) => (
    <label className="grid min-w-0 grid-cols-[1fr_auto] items-baseline gap-x-2 gap-y-1 text-sm">
        <span className="font-medium text-neutral-950">{label}</span>
        <span className="font-mono text-xs text-neutral-700" aria-hidden>
            {value}px
        </span>
        <input
            className="col-span-2 h-7 w-full min-w-0 accent-primary-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400"
            type="range"
            min={0}
            max={max}
            value={value}
            aria-valuetext={`${value} pixels`}
            onChange={event => {
                setValue(event.target.valueAsNumber);
            }}
        />
    </label>
);

export const RadiusDemo = () => {
    const [radius, setRadius] = useState(24);
    const [padding, setPadding] = useState(10);
    const [border, setBorder] = useState(2);
    const [same, setSame] = useState(false);

    return (
        <OverlayFigure title="Try the inner radius formula" label="Corner" id="radius-demo">
            <div className="border-b border-line px-3 py-3 sm:px-4">
                <div className="grid gap-x-5 gap-y-2 sm:grid-cols-3">
                    <Slider label="Outer radius" value={radius} max={40} setValue={setRadius} />
                    <Slider label="Padding" value={padding} max={24} setValue={setPadding} />
                    <Slider label="Border width" value={border} max={8} setValue={setBorder} />
                </div>
                <fieldset className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-950">
                    <legend className="mb-1 font-medium">Inner corner</legend>
                    <label className="inline-flex items-center gap-2">
                        <input
                            type="radio"
                            name="inner-corner"
                            className="accent-primary-500"
                            checked={!same}
                            onChange={() => {
                                setSame(false);
                            }}
                        />
                        Concentric
                    </label>
                    <label className="inline-flex items-center gap-2">
                        <input
                            type="radio"
                            name="inner-corner"
                            className="accent-primary-500"
                            checked={same}
                            onChange={() => {
                                setSame(true);
                            }}
                        />
                        Same radius
                    </label>
                </fieldset>
            </div>
            <div className={styles.stage}>
                <RadiusPair radius={radius} padding={padding} border={border} same={same} live />
            </div>
            <figcaption className={styles.caption}>
                In concentric mode, increase the inset until it reaches the outer radius. The inner
                corner becomes square.
            </figcaption>
        </OverlayFigure>
    );
};
