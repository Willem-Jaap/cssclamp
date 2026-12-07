import {
    snapToSpacing,
    solve,
    spacingDefaults,
    type SpacingBox,
    type SpacingText,
} from '~/utils/spacing';

export interface ExampleText extends SpacingText {
    text: string;
    emphasis?: boolean;
    status?: string;
}

export interface ExampleBox extends SpacingBox {
    children: (ExampleText | ExampleBox)[];
}

export const statCard: ExampleBox = {
    id: 'Seat usage',
    children: [
        { text: 'Seats used', lines: 1, size: 12 },
        { text: 'Full', lines: 1, size: 24, pair: true, emphasis: true },
    ],
};

export const settingsRow: ExampleBox = {
    id: 'Notification setting',
    children: [
        { text: 'Email alerts', lines: 1, size: 16, emphasis: true, status: 'On' },
        { text: 'Weekly digest', lines: 1, size: 14, pair: true },
    ],
};

export const dialog: ExampleBox = {
    id: 'Dialog body',
    children: [
        { text: 'Share access', lines: 1, size: 20, emphasis: true },
        { text: 'Invite people to edit.', lines: 1, size: 14, pair: true },
        {
            id: 'Access panel',
            children: [
                { text: 'Access', lines: 1, size: 14 },
                { text: 'Editors only', lines: 1, size: 22, pair: true, emphasis: true },
            ],
        },
    ],
};

export const cardGroup: ExampleBox = {
    id: 'Workspace overview',
    row: true,
    surface: false,
    children: [
        {
            id: 'Storage card',
            children: [
                { text: 'Storage', lines: 1, size: 12 },
                { text: 'Full', lines: 1, size: 24, pair: true, emphasis: true },
            ],
        },
        {
            id: 'Backups card',
            children: [
                { text: 'Backups', lines: 1, size: 12 },
                { text: 'Sync\npaused', lines: 2, size: 18, pair: true, emphasis: true },
            ],
        },
    ],
};

const bodyCopy = ['Drop in for help.', 'Bring your draft.', 'Ask the team.'];

export const contentCard = (size = 16, lines = 2, pair = false): ExampleBox => ({
    id: 'Workshop card',
    children: [
        { text: 'Open studio', lines: 1, size: 20, emphasis: true },
        { text: 'Print workshop', lines: 1, size: 14, pair: true },
        { text: bodyCopy.slice(0, lines).join('\n'), lines, size, pair },
    ],
});

export const rootSize = 16;
export const spacingUnit = rootSize * 0.25;

export const solveExample = (box: ExampleBox) =>
    solve(box, spacingDefaults, (px, cap) => snapToSpacing(px, spacingUnit, cap));
