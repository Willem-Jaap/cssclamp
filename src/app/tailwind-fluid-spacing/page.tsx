import type { Metadata } from 'next';
import Link from 'next/link';

import Faq, { type FaqItem } from '~/components/content/faq';
import Prose from '~/components/content/prose';

import { pageMetadata } from '~/lib/site';

const description =
    'Build a Tailwind fluid spacing scale with clamp(). Copy v4 @theme tokens or v3 spacing config for responsive padding, margin and gaps.';

const faq: FaqItem[] = [
    {
        question: 'Does Tailwind CSS have a built-in fluid spacing scale?',
        answer: 'Tailwind’s default spacing scale uses fixed rem steps. Add your own named clamp() values in v4 @theme or v3 theme.extend.spacing to create a fluid scale.',
    },
    {
        question: 'Can I use a fluid spacing token for negative margins?',
        answer: 'Yes. Use the negative margin utility, for example -mx-fluid-s-m. Tailwind negates the resolved spacing value, so the margin grows in magnitude as the clamp() grows.',
    },
    {
        question: 'Should every gap and padding value be fluid?',
        answer: 'Start with values that benefit from more room as the layout grows, such as page gutters and section padding. A fixed rem gap often works well inside compact controls.',
    },
];

const Page = () => {
    return (
        <Prose
            eyebrow="Tailwind CSS"
            title="Fluid spacing in Tailwind CSS"
            lede="Make padding, margin and gaps grow smoothly between two widths. Define your spacing scale once and use it in Tailwind CSS v4 or v3."
            article={{ path: '/tailwind-fluid-spacing', description }}>
            <h2>How do you build a fluid spacing scale?</h2>
            <p>
                Give each named step a small and large size, then use <code>clamp()</code> to grow
                between those sizes over the same width range. An adjacent pair like{' '}
                <code>s-m</code> starts at the small end of <code>s</code> and finishes at the large
                end of <code>m</code>.
            </p>
            <p>
                For example, start at 16px and end at 20px for <code>s</code>. Multiply both by 1.25
                to get 20px and 25px for <code>m</code>. Over a range of 360px to 1440px, a{' '}
                <code>gap-fluid-s</code> would grow from 16px to 20px and a{' '}
                <code>px-fluid-s-m</code> gutter would grow from 16px to 25px, assuming a 16px root
                font size. The examples below round each result to three decimals.
            </p>
            <p>
                Use the <Link href="/spacing-clamp-generator">spacing clamp() generator</Link> to
                preview a single step, or generate the full scale with the{' '}
                <Link href="/agent-skills">Tailwind spacing skill</Link>.
            </p>
            <p>
                If you need sizes to start from,{' '}
                <Link href="/how-to-determine-spacing">
                    calculate padding and gaps from your content
                </Link>{' '}
                at each end of the range.
            </p>

            <h2>How do you add fluid spacing in Tailwind CSS v4?</h2>
            <p>
                Add <code>--spacing-*</code> variables to <code>@theme</code> in the stylesheet that
                imports Tailwind. Tailwind uses those lengths when it generates classes such as{' '}
                <code>gap-fluid-s</code>, <code>mb-fluid-m</code> and <code>px-fluid-s-m</code>.
            </p>
            <pre>
                <code>{`@import 'tailwindcss';

@theme {
    --spacing-fluid-s: clamp(1rem, 0.917rem + 0.37vw, 1.25rem);
    --spacing-fluid-m: clamp(1.25rem, 1.146rem + 0.463vw, 1.563rem);
    --spacing-fluid-s-m: clamp(1rem, 0.813rem + 0.833vw, 1.563rem);
}`}</code>
            </pre>
            <p>
                Keep the existing <code>--spacing</code> base when adding named tokens. Numeric
                utilities such as <code>p-4</code> typically multiply that base by four, so changing
                it can alter many existing classes.
            </p>
            <p>
                Prefix the names, for example with <code>fluid-</code>. Tailwind v4 sizing utilities
                such as <code>max-w-*</code> check <code>--spacing-*</code> before{' '}
                <code>--container-*</code>, so a token called <code>--spacing-2xl</code> would
                quietly change what <code>max-w-2xl</code> means.
            </p>

            <h2>How do you add fluid spacing in Tailwind CSS v3?</h2>
            <p>
                Merge the same values into <code>theme.extend.spacing</code> in your existing{' '}
                <code>tailwind.config.js</code>. The named utilities become available alongside the
                default scale.
            </p>
            <pre>
                <code>{`// Inside theme.extend in tailwind.config.js
spacing: {
    'fluid-s': 'clamp(1rem, 0.917rem + 0.37vw, 1.25rem)',
    'fluid-m': 'clamp(1.25rem, 1.146rem + 0.463vw, 1.563rem)',
    'fluid-s-m': 'clamp(1rem, 0.813rem + 0.833vw, 1.563rem)',
},`}</code>
            </pre>
            <p>The markup is the same in both versions.</p>
            <pre>
                <code>{`<section class="grid gap-fluid-s px-fluid-s-m">
    <div>First item</div>
    <div>Second item</div>
</section>`}</code>
            </pre>

            <h2>How do you write a one-off fluid padding class?</h2>
            <p>
                Put <code>clamp()</code> in a Tailwind arbitrary value. Remove literal spaces from
                the class name so Tailwind can read it as one class and restore the spaces around
                the arithmetic operator.
            </p>
            <pre>
                <code>{`<section class="px-[clamp(1rem,0.813rem+0.833vw,1.563rem)]">
    Content with fluid gutters
</section>`}</code>
            </pre>
            <p>
                Generate the class for your own sizes with the{' '}
                <Link href="/tailwind-clamp-generator">Tailwind clamp() generator</Link>. See the{' '}
                <Link href="/tailwind">Tailwind CSS clamp() guide</Link> for font size examples.
            </p>

            <h2>How do you scale spacing with a container?</h2>
            <p>
                Use <code>cqi</code> to size a component’s padding from the inline size of its
                nearest eligible ancestor. Set up that ancestor with <code>@container</code> in v4
                or <code>[container-type:inline-size]</code> in v3.
            </p>
            <pre>
                <code>{`<div class="@container">
    <article class="p-[clamp(1rem,0.625rem+1.875cqi,1.563rem)]">
        Card with fluid padding
    </article>
</div>`}</code>
            </pre>
            <p>
                This example uses a 320px to 800px container range. Recalculate the coefficients for
                the component’s actual widths. The{' '}
                <Link href="/container-query-units">container query units guide</Link> explains how
                the reference size is chosen.
            </p>

            <h2>How do you check fluid spacing at larger text sizes?</h2>
            <p>
                Use <code>rem</code> for the bounds and the constant part of the preferred value so
                they respond to the root font size. Check the layout at 200% zoom and with a larger
                default font to make sure padding and gaps leave room for the content.
            </p>
            <p>
                If items need to wrap or stack at narrow widths, use a layout rule alongside your
                fluid tokens. The <Link href="/guide">CSS clamp() guide</Link> explains when to use
                a fluid value and when to use a breakpoint.
            </p>

            <div className="not-prose mt-16">
                <Faq title="What else should you know about fluid spacing?" items={faq} />
            </div>
        </Prose>
    );
};

export const metadata: Metadata = pageMetadata({
    title: 'Tailwind Fluid Spacing Scale for CSS v4 and v3',
    description,
    path: '/tailwind-fluid-spacing',
});

export default Page;
