import type { Metadata } from 'next';
import Link from 'next/link';

import Faq, { type FaqItem } from '~/components/content/faq';
import Prose from '~/components/content/prose';

import { pageMetadata } from '~/lib/site';

const description =
    'Work out how much padding a card should have from its font sizes, line counts and nested content. See a worked example with Tailwind CSS classes.';

const faq: FaqItem[] = [
    {
        question: 'Does every card need the same padding?',
        answer: 'Cards with similar content usually land on the same spacing step. In a set of cards that deliberately share a frame, you can keep a shared inset and use the calculation to check whether the densest card has enough room.',
    },
    {
        question: 'Can I calculate padding without Tailwind CSS?',
        answer: 'Yes. Run the fix-spacing script with --format px or --format rem to get CSS padding and gap values on the same scale as the Tailwind classes.',
    },
    {
        question: 'Should I apply this formula to buttons and inputs?',
        answer: 'Apply it to content boxes such as cards, dialog bodies and list rows. Keep the existing spacing rules for fixed-height controls, layout insets and widths.',
    },
];

const Page = () => {
    return (
        <Prose
            eyebrow="CSS spacing"
            title="How much padding should a card have?"
            lede="Use the size and amount of text inside a card to calculate its padding, then round to a step on your spacing scale."
            article={{ path: '/consistent-padding', description }}>
            <h2>How do you calculate card padding from its content?</h2>
            <p>
                Average the font sizes across the rendered lines, then multiply that average by 0.75
                and increase it as the line count grows. With the default settings, a two-line card
                averaging 18px gets 21.6px before rounding.
            </p>
            <pre>
                <code>padding = 0.75 × average font size × (1 + 0.6 × log₂(line count))</code>
            </pre>
            <p>
                Count each inner box as one line at its own average font size and give the outer box
                a padding target of at least 1.5 times the largest inner padding before capping and
                rounding. The default cap is 48px. A group with no padded surface gets gaps and
                passes through the largest child padding.
            </p>

            <h2>How much space should go between a title and description?</h2>
            <p>
                For a title and its subtitle, start with a quarter of the subtitle’s font size. For
                a separate block of text, start with one and a half times the font size of that
                block.
            </p>
            <p>
                The gap grows as the text on either side wraps. For boxes in a row or stack, start
                with 1.1 times the largest child padding in that group. Set the gap on the flex or
                grid parent.
            </p>

            <h2>What does this look like in a Tailwind card?</h2>
            <p>
                A one-line 12px label and one-line 24px value give a stat card 20px of padding and a
                6px gap. On the default Tailwind spacing scale, those are <code>p-5</code> and{' '}
                <code>gap-1.5</code>.
            </p>
            <p>
                Save the content as <code>tree.json</code>. Mark the value as part of a pair so the
                calculator uses the tighter gap.
            </p>
            <pre>
                <code>{`{
    "id": "stat-card",
    "children": [
        { "text": "Seats used", "size": 12, "lines": 1 },
        { "text": "8 of 10", "size": 24, "lines": 1, "pair": true }
    ]
}`}</code>
            </pre>
            <p>
                Run the calculator from the installed <code>fix-spacing</code> directory.
            </p>
            <pre>
                <code>{`$ node scripts/fix-spacing.mjs tree.json
stat-card: p-5  (20px)
  gap-1.5  6px  "Seats used" → "8 of 10"`}</code>
            </pre>
            <pre>
                <code>{`<article class="flex flex-col gap-1.5 rounded-lg border p-5">
    <h3 class="text-xs">Seats used</h3>
    <p class="text-2xl font-semibold">8 of 10</p>
</article>`}</code>
            </pre>
            <p>
                Installation and example prompts are on the{' '}
                <Link href="/agent-skills">CSS Clamp agent skills page</Link>.
            </p>

            <h2>How can section padding grow with the screen?</h2>
            <p>
                Calculate the padding at the narrow and wide layouts using the font sizes and line
                counts at each width. If padding should grow with the layout, use those results as
                the bounds of a <code>clamp()</code> value.
            </p>
            <p>
                Generate the value with the{' '}
                <Link href="/spacing-clamp-generator">spacing clamp() generator</Link>. To share it
                across Tailwind components, use a <code>fluid-*</code> token as shown in the{' '}
                <Link href="/tailwind-fluid-spacing">Tailwind fluid spacing guide</Link>.
            </p>

            <div className="not-prose mt-16">
                <Faq title="What else should you know about card padding?" items={faq} />
            </div>
        </Prose>
    );
};

export const metadata: Metadata = pageMetadata({
    title: 'How Much Padding Should a Card Have?',
    description,
    path: '/consistent-padding',
});

export default Page;
