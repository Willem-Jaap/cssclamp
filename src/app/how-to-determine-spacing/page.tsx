import type { Metadata } from 'next';
import Link from 'next/link';

import Faq, { type FaqItem } from '~/components/content/faq';
import Prose from '~/components/content/prose';
import { spacingDefaults } from '~/utils/spacing';

import { ContentCardDemo } from '~/app/how-to-determine-spacing/content-card-demo';
import {
    cardGroup,
    dialog,
    rootSize,
    settingsRow,
    spacingUnit,
    statCard,
} from '~/app/how-to-determine-spacing/examples';
import { SpacingDiagram } from '~/app/how-to-determine-spacing/spacing-diagram';
import { SpacingFigure } from '~/app/how-to-determine-spacing/spacing-figure';
import { pageMetadata } from '~/lib/site';

const path = '/how-to-determine-spacing';
const title = 'How to determine spacing in UI design';
const description =
    'Calculate consistent UI padding and gaps from font sizes, line counts and nested content. See visual CSS and Tailwind examples and try the live demo.';

const { k, alpha, nesting, gapRatio, tight, loose, beta, cap } = spacingDefaults;

const faq: FaqItem[] = [
    {
        question: 'Should all cards in a grid use the same padding?',
        answer: 'Use a shared inset if the cards need to line up. Calculate padding for each card to see what the densest one needs, then check the shared inset against the rest of the set.',
    },
    {
        question: 'How do I space a form?',
        answer: 'Keep the control heights and insets from your design system. Set the label and help-text gaps within a field group, then use a larger parent gap between field groups. Apply the padding formula to the panel that holds the form.',
    },
    {
        question: 'What if the text wraps differently on mobile?',
        answer: 'Count the rendered lines at the width you are checking. If both layouts need different padding or gaps, calculate each one separately and use those values at the appropriate widths.',
    },
    {
        question: 'Can I use the formula without Tailwind CSS?',
        answer: 'Yes. Run the fix-spacing script with --format px or --format rem to get CSS lengths snapped to the same scale.',
    },
];

const Page = () => (
    <Prose
        eyebrow="CSS spacing"
        title={title}
        lede="Use the size and amount of text to choose padding, then use the relationship between items to choose the gaps. The same method works for cards, settings rows, dialog bodies and sections."
        article={{ path, description }}>
        <h2>Why should spacing come from content?</h2>
        <p>
            Font size gives you a starting point for the space around text. Line count accounts for
            how much of it a box contains, and the relationship between neighbouring items tells you
            how tightly to group them.
        </p>

        <h2>How much padding should a box have?</h2>
        <p>
            Average its font sizes, weighting each by the number of rendered lines at that size.
            Multiply the average by {k}, then increase it logarithmically as lines are added so
            longer content gets diminishing increases.
        </p>
        <pre className="whitespace-pre-wrap">
            <code>{`padding from content = ${k} × average font size × (1 + ${alpha} × log₂(lines))`}</code>
        </pre>
        <p>
            Use at least one line in the logarithm. The examples below use the default Tailwind
            scale. Hatching marks padding, and solid bands mark gaps.
        </p>
        <SpacingFigure title="Stat card">
            <SpacingDiagram
                box={statCard}
                caption="The label and value each contribute one line to the padding calculation. The value’s font size sets the tight gap inside the pair."
            />
        </SpacingFigure>

        <h2>How do you space text from text?</h2>
        <p>
            Base the gap on the font size of the text that follows it. Use a smaller factor for a
            pair such as a title and subtitle, and a larger one when the next text starts a separate
            block.
        </p>
        <pre className="whitespace-pre-wrap">
            <code>{`text gap = factor × next font size × (1 + ${beta} × log₂(lines))`}</code>
        </pre>
        <p>
            The factor is {tight} for a pair and {loose} for a separate block. Add the lines on both
            sides of the gap and subtract one, keeping a minimum of one.
        </p>
        <ContentCardDemo />

        <h2>How do nested boxes get their padding?</h2>
        <p>
            Calculate the inner boxes first. Give the outer box the larger of its content-based
            padding and {nesting} times the largest snapped child padding, then cap and snap the
            result.
        </p>
        <p>
            For the outer content average, count each child box as one line at its own average font
            size. The default padding cap is {cap}px. Once the padding is set, use the{' '}
            <Link href="/nested-border-radius">nested border radius formula</Link> to match the
            corners of adjacent surfaces.
        </p>
        <SpacingFigure title="Dialog body">
            <SpacingDiagram
                box={dialog}
                caption="The access panel gets padding from its own text. The dialog body uses the nesting rule because the panel’s padding, scaled up, exceeds the dialog’s content-based value."
            />
        </SpacingFigure>

        <h2>How much space should go between boxes?</h2>
        <p>
            Multiply the largest child padding in the row or stack by {gapRatio}, then snap the gap
            to the scale. Use that same gap wherever a box borders another item in the group.
        </p>

        <h2>How do you space a group without a surface?</h2>
        <p>
            Apply the calculated gap to the group and let each child keep its own padding. Pass the
            largest child padding through if the group sits inside a padded box.
        </p>
        <SpacingFigure title="Section with a row of cards">
            <SpacingDiagram
                box={cardGroup}
                caption="The workspace overview has no inset of its own. The larger card padding sets the shared horizontal gap."
            />
        </SpacingFigure>

        <h2>Which spacing should stay fixed?</h2>
        <p>
            Keep the dimensions and insets that belong to fixed-height controls, along with layout
            gutters, widths and deliberate exceptions. In a settings row, you can calculate the
            row’s padding and text gap while keeping the status badge at its set height.
        </p>
        <SpacingFigure title="Settings row">
            <SpacingDiagram
                box={settingsRow}
                caption="The label and supporting text set the row padding. The supporting text sets the pair gap. The status badge has its own sizing."
            />
        </SpacingFigure>

        <h2>Should you use padding, margin or gap?</h2>
        <p>
            Use padding between a surface and its contents, and set <code>gap</code> on the flex or
            grid parent for space between siblings. When a stack needs different gaps, wrap the
            items that belong together and give that group its own gap.
        </p>

        <h2>How do you snap spacing to a Tailwind scale?</h2>
        <p>
            Round to the nearest supported step, taking the smaller step at a tie. For padding,
            consider only steps within the cap. The default Tailwind base is{' '}
            {spacingUnit / rootSize}rem, or {spacingUnit}px at a {rootSize}px root.
        </p>
        <p>
            Multiply the class suffix by that base to get the CSS length. If your project uses a
            custom base, pass it to the skill with <code>--unit</code>.
        </p>

        <h2>When should padding or gaps use clamp()?</h2>
        <p>
            When spacing should change smoothly with width, calculate it at the narrow and wide
            layouts using the type sizes and rendered lines at each. Use the resulting lengths as
            the bounds for <code>clamp()</code>.
        </p>
        <p>
            Use the <Link href="/spacing-clamp-generator">spacing clamp() generator</Link> for an
            individual value or the{' '}
            <Link href="/tailwind-fluid-spacing">Tailwind fluid spacing guide</Link> to share a
            scale across components.
        </p>

        <h2>How can a coding agent calculate the spacing?</h2>
        <p>
            Install the <code>fix-spacing</code> skill and ask your agent to measure the text in
            your UI and calculate the padding and gaps. The script returns Tailwind classes or plain
            CSS lengths.
        </p>
        <pre>
            <code>npx skills add Willem-Jaap/cssclamp</code>
        </pre>
        <p>
            See example prompts on the <Link href="/agent-skills">CSS Clamp agent skills page</Link>
            .
        </p>

        <div className="not-prose mt-16">
            <Faq title="What else should you know about UI spacing?" items={faq} />
        </div>
    </Prose>
);

export const metadata: Metadata = pageMetadata({ title, description, path });

export default Page;
