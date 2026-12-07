import type { Metadata } from 'next';
import Link from 'next/link';

import Faq, { type FaqItem } from '~/components/content/faq';
import Prose from '~/components/content/prose';

import { RadiusDemo } from '~/app/nested-border-radius/radius-demo';
import {
    ControlExample,
    ImageExample,
    LayersExample,
    PanelExample,
    RadiusComparison,
} from '~/app/nested-border-radius/radius-examples';
import { pageMetadata } from '~/lib/site';

const path = '/nested-border-radius';
const title = 'How to calculate nested border radius in UI design';
const description =
    'Calculate nested border radius from the outer radius, padding and border width. Compare concentric corners in a live demo and see CSS and Tailwind examples.';

const faq: FaqItem[] = [
    {
        question: 'Does the border count in the inner border radius formula?',
        answer: 'Yes. Measure from the outside of the parent’s border to the outside of the child’s border. For a directly nested child, subtract the parent’s padding and border width.',
    },
    {
        question: 'What if the padding is larger than the outer radius?',
        answer: 'Use zero for a square inner corner. If the design needs a slight curve, use a small minimum such as 2px and check how it looks alongside the outer corner.',
    },
    {
        question: 'Should I snap the result to the nearest Tailwind radius?',
        answer: 'Use a token when it differs by about 1px or less. Apply the exact value or a calculation if the closest token is further away. For more layers, calculate from the radius you actually applied.',
    },
    {
        question: 'Can I use the same percentage radius for both boxes?',
        answer: 'A percentage uses the width for the horizontal radius and the height for the vertical radius. Each box has its own dimensions. Work with the resulting lengths if the corners need to line up.',
    },
];

const Page = () => (
    <Prose
        eyebrow="CSS border radius"
        title={title}
        lede="Give nested corners the same centre by subtracting the inset from the outer radius. See how the rule works for cards, controls and images, then adjust the measurements yourself."
        article={{ path, description }}>
        <h2>What is the inner border radius formula?</h2>
        <p>
            Subtract the inset from the outer radius and stop at zero. The inset is the distance
            between the two border-box edges, usually the parent’s padding plus its border width.
        </p>
        <pre className="whitespace-pre-wrap">
            <code>inner radius = max(0, outer radius − inset)</code>
        </pre>
        <RadiusComparison />
        <p>
            To wrap a child whose radius you already know, add the inset instead. An 8px corner
            inside a wrapper with 7px of padding and a 1px border needs a 16px outer radius.
        </p>
        <RadiusDemo />

        <h2>How do you match the corners of panels and controls?</h2>
        <p>
            Measure the edges that sit closest together. A card’s panel can match the bottom corners
            even when a heading adds space above it. A selected segment can match the adjacent end
            of its track.
        </p>
        <PanelExample />
        <ControlExample />
        <p>
            If you also need to choose the padding and gaps, start with the{' '}
            <Link href="/how-to-determine-spacing">UI spacing guide</Link>.
        </p>

        <h2>How should you round an image inside a card?</h2>
        <p>
            Give a padded image its own calculated radius where its edge is visible beside the
            card’s corner. For an image that runs flush to the card edge,{' '}
            <code>overflow: hidden</code> can clip it to the card’s curved padding edge.
        </p>
        <ImageExample />

        <h2>How do you calculate radius through several layers?</h2>
        <p>
            Work from the outside in. At each step, subtract the next inset from the radius you
            actually applied to the parent.
        </p>
        <LayersExample />

        <h2>What if the inset differs by side?</h2>
        <p>
            Calculate each corner from its adjacent edges. For an exact concentric ellipse, subtract
            the horizontal inset from the horizontal radius, and the vertical inset from the
            vertical radius.
        </p>
        <p>
            A 24px outer corner inset 8px horizontally and 12px vertically gives 16px by 12px. Use{' '}
            <code>border-top-left-radius: 16px 12px</code> for one corner or{' '}
            <code>border-radius: 16px / 12px</code> if all four corners use that pair. Floor each
            result at zero. If either axis reaches zero, CSS draws a square corner.
        </p>
        <p>
            If you need a single circular radius, subtract the smaller inset and check the visible
            gap on both sides.
        </p>

        <h2>How do pills and percentage radii affect the calculation?</h2>
        <p>
            Keep <code>9999px</code> or <code>rounded-full</code> only when the inner box should
            also be a pill or circle. For a distinct inner curve, start with the used outer radius,
            which is half the height of a horizontal pill, then subtract the inset.
        </p>
        <p>
            Percentage radii resolve against each box’s width and height independently. For
            concentric corners, work with the resulting horizontal and vertical lengths and account
            for any scaling the browser applies to keep adjacent corners from overlapping.
        </p>

        <h2>Can a nested border radius use clamp()?</h2>
        <p>
            Yes. Use <code>calc()</code> to subtract the inset from the outer radius, and wrap the
            result in <code>max(0px, …)</code> to keep the value non-negative. Either input can use{' '}
            <code>clamp()</code>.
        </p>
        <pre>
            <code>{`.card {
  border-radius: var(--radius-card);
  padding: var(--card-padding);
  border: var(--card-border, 0px) solid;
}
.card__inner {
  border-radius: max(0px, calc(
    var(--radius-card) - var(--card-padding) - var(--card-border, 0px)
  ));
}`}</code>
        </pre>
        <p>
            Use the{' '}
            <Link href="/border-radius-clamp-generator">border radius clamp() generator</Link> to
            set the outer radius bounds.
        </p>

        <h2>How do you set nested border radius in Tailwind?</h2>
        <p>
            Use the closest project radius token when it’s within about 1px. Use an arbitrary value
            or a token-based calculation when the gap is larger or the result changes with width.
        </p>
        <p>
            Tailwind v4 exposes radius tokens as <code>--radius-*</code>, and{' '}
            <code>--spacing(2)</code> gives the length used by <code>p-2</code>. For an inner
            element inside a borderless <code>rounded-xl p-2</code> parent, use this class.
        </p>
        <pre>
            <code>rounded-[max(0px,calc(var(--radius-xl)_-_--spacing(2)))]</code>
        </pre>
        <p>
            In Tailwind v3, read the matching values from <code>theme.borderRadius</code> and{' '}
            <code>theme.spacing</code>. Include the border width in either version if the parent has
            a border.
        </p>
        <pre>
            <code>rounded-[max(0px,calc(theme(borderRadius.xl)_-_theme(spacing.2)))]</code>
        </pre>

        <h2>How can a coding agent fix nested corners?</h2>
        <p>
            Install the <code>nested-radius</code> skill and ask your agent to measure the insets
            and compare the selected corners. The bundled script accepts a tree of boxes and returns
            exact CSS lengths and nearby Tailwind classes.
        </p>
        <pre>
            <code>npx skills add Willem-Jaap/cssclamp --skill nested-radius</code>
        </pre>
        <p>
            Find example prompts on the{' '}
            <Link href="/agent-skills">CSS Clamp agent skills page</Link>.
        </p>

        <div className="not-prose mt-16">
            <Faq title="What else should you check when nesting corners?" items={faq} />
        </div>
    </Prose>
);

export const metadata: Metadata = pageMetadata({ title, description, path });

export default Page;
