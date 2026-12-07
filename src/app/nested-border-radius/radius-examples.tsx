import { BellIcon, CheckIcon, LockIcon } from 'lucide-react';
import Image from 'next/image';

import { OverlayFigure } from '~/components/content/overlay-figure';
import { solveRadius } from '~/utils/radius';

import { RadiusPair, Specimen, Surface } from '~/app/nested-border-radius/radius-diagram';
import styles from '~/app/nested-border-radius/radius-preview.module.css';

export const RadiusComparison = () => (
    <OverlayFigure title="Same radius and concentric corners" label="Corner" id="radius-comparison">
        <div className={`${styles.stage} ${styles.comparison} ${styles.pairComparison}`}>
            <RadiusPair radius={32} padding={11} border={1} same title="Same radius" />
            <RadiusPair radius={32} padding={11} border={1} title="Concentric" />
        </div>
        <figcaption className={styles.caption}>
            Both outer boxes have a 12px inset. The 20px inner radius shares the outer corner’s
            centre. Reusing the 32px radius moves the inner centre further into the box.
        </figcaption>
    </OverlayFigure>
);

export const PanelExample = () => {
    const box = {
        id: 'Card',
        radius: 24,
        padding: 11,
        border: 1,
        children: [{ id: 'Panel' }],
    };
    const result = solveRadius(box);

    return (
        <OverlayFigure title="Card with an inner panel" label="Corner" id="radius-panel">
            <div className={styles.stage}>
                <Specimen result={result}>
                    <Surface box={box} result={result} className={styles.surface}>
                        <p className={styles.cardTitle}>Workspace settings</p>
                        <Surface
                            result={result.children[0]}
                            className={`${styles.panel} ${styles.settings}`}>
                            <LockIcon size={16} aria-hidden />
                            <div>
                                <p className="font-medium">Access</p>
                                <p className="text-sm text-neutral-700">
                                    Only invited members can join.
                                </p>
                            </div>
                        </Surface>
                    </Surface>
                </Specimen>
            </div>
            <figcaption className={styles.caption}>
                The panel’s lower corners sit 12px from the card’s edges. Its upper corners have
                more space above because the card title sits there.
            </figcaption>
        </OverlayFigure>
    );
};

export const ControlExample = () => {
    const box = {
        id: 'Track',
        radius: 12,
        padding: 3,
        border: 1,
        children: [{ id: 'Active segment' }],
    };
    const result = solveRadius(box);

    return (
        <OverlayFigure title="Segmented control" label="Corner" id="radius-control">
            <div className={styles.stage}>
                <Specimen result={result}>
                    <Surface
                        box={box}
                        result={result}
                        className={`${styles.surface} ${styles.segments}`}>
                        <Surface result={result.children[0]} className={styles.segment}>
                            <CheckIcon size={16} aria-hidden />
                            List
                        </Surface>
                        <span className={styles.segment}>Grid</span>
                    </Surface>
                </Specimen>
            </div>
            <figcaption className={styles.caption}>
                The active segment sits 4px from the track’s left and bottom edges. Subtract that
                from 12px to get an 8px corner.
            </figcaption>
        </OverlayFigure>
    );
};

const ImageCard = ({ clipped = false }: { clipped?: boolean }) => {
    const box = {
        id: 'Card',
        radius: 24,
        padding: clipped ? 0 : 7,
        border: 1,
        children: [{ id: clipped ? 'Clipped edge' : 'Image' }],
    };
    const result = solveRadius(box);
    const photo = (
        <Image
            className={styles.photo}
            src="/assets/images/nested-radius-lake.webp"
            alt="Still lake beneath a mountain ridge"
            width={640}
            height={400}
        />
    );

    return (
        <Specimen
            result={result}
            clipped={clipped}
            title={clipped ? 'Flush with clipping' : 'Padded with its own radius'}>
            <Surface
                box={box}
                result={result}
                className={`${styles.surface} ${clipped ? styles.clip : ''}`}>
                <p className={styles.cardTitle}>Alpine lake</p>
                {clipped ? (
                    photo
                ) : (
                    <Surface result={result.children[0]} className={styles.clip}>
                        {photo}
                    </Surface>
                )}
            </Surface>
        </Specimen>
    );
};

export const ImageExample = () => (
    <OverlayFigure title="Images inside cards" label="Corner" id="radius-images">
        <div className={`${styles.stage} ${styles.comparison}`}>
            <ImageCard />
            <ImageCard clipped />
        </div>
        <figcaption className={styles.caption}>
            The padded image draws its own 16px corners. In the flush card, overflow clipping
            follows the padding edge, just inside the 1px border.
        </figcaption>
    </OverlayFigure>
);

export const LayersExample = () => {
    const button = {
        id: 'Button',
        padding: 7,
        border: 1,
        children: [{ id: 'Icon chip' }],
    };
    const panel = { id: 'Panel', padding: 7, border: 1, children: [button] };
    const card = { id: 'Card', radius: 32, padding: 7, border: 1, children: [panel] };
    const result = solveRadius(card);
    const [panelResult] = result.children;
    const [buttonResult] = panelResult.children;

    return (
        <OverlayFigure title="Card, panel, button and icon chip" label="Corner" id="radius-layers">
            <div className={styles.stage}>
                <Specimen result={result}>
                    <Surface result={result} box={card} className={styles.surface}>
                        <Surface result={panelResult} box={panel} className={styles.panel}>
                            <Surface result={buttonResult} box={button} className={styles.action}>
                                <Surface result={buttonResult.children[0]} className={styles.chip}>
                                    <BellIcon size={16} aria-hidden />
                                </Surface>
                                <span className="font-medium">Manage alerts</span>
                            </Surface>
                        </Surface>
                    </Surface>
                </Specimen>
            </div>
            <figcaption className={styles.caption}>
                Each of the three insets is 8px. The four lower-left arcs share one centre, from the
                card’s 32px corner to the icon chip’s 8px corner.
            </figcaption>
        </OverlayFigure>
    );
};
