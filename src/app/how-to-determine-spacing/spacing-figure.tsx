import { type ReactNode } from 'react';

import { OverlayFigure } from '~/components/content/overlay-figure';

export const SpacingFigure = ({ title, children }: { title: string; children: ReactNode }) => (
    <OverlayFigure title={title} label="Spacing">
        {children}
    </OverlayFigure>
);
