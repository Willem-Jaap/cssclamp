import type { Metadata } from 'next';
import Link from 'next/link';

import Faq, { type FaqItem } from '~/components/content/faq';
import Prose from '~/components/content/prose';

import { pageMetadata, site } from '~/lib/site';

const description =
    'Install the CSS Clamp agent skills for Codex, Claude Code and Cursor. Calculate fluid CSS values, generate Tailwind spacing scales and fix padding or nested corners.';

const faq: FaqItem[] = [
    {
        question: 'Can I install just the Tailwind spacing skill?',
        answer: 'Yes. Run npx skills add Willem-Jaap/cssclamp --skill tailwind-spacing to select only that skill. Its script and calculator are bundled with it.',
    },
    {
        question: 'Do the agent skills add a dependency to my website?',
        answer: 'The skills run in your coding agent’s environment. Their scripts print CSS or Tailwind configuration for you to use in your project.',
    },
    {
        question: 'Do I need Node.js to generate a scale?',
        answer: 'The bundled command-line scripts use Node.js. For a single fluid value in the browser, you can use the CSS Clamp generators.',
    },
];

const Page = () => {
    return (
        <Prose
            eyebrow="Coding agents"
            title="CSS Clamp agent skills"
            lede="Give your coding agent scripts for fluid CSS values, Tailwind spacing scales, consistent padding and concentric corners."
            article={{ path: '/agent-skills', description }}>
            <h2>How do you install the CSS Clamp skills?</h2>
            <p>
                Run the skills CLI from your project and select <code>css-clamp</code>,{' '}
                <code>tailwind-spacing</code>, <code>fix-spacing</code> and{' '}
                <code>nested-radius</code> as needed. The installer lets you choose a supported
                agent such as Codex, Claude Code or Cursor.
            </p>
            <pre>
                <code>npx skills add Willem-Jaap/cssclamp</code>
            </pre>

            <h2>When should you use the css-clamp skill?</h2>
            <p>
                Use <code>css-clamp</code> for individual fluid lengths or a type scale. Its
                calculator turns two sizes and two widths into a rem-based <code>clamp()</code>{' '}
                value for a viewport or container.
            </p>
            <pre>
                <code>Make the main heading scale from 36px to 64px between 360px and 1440px.</code>
            </pre>
            <p>
                See the <Link href="/guide">CSS clamp() guide</Link> for how the preferred value
                works and when to use it.
            </p>

            <h2>When should you use the tailwind-spacing skill?</h2>
            <p>
                Use <code>tailwind-spacing</code> for a shared scale of fluid padding, margins and
                gaps. It generates named steps and adjacent pairs as Tailwind v4 <code>@theme</code>{' '}
                tokens, Tailwind v3 config entries or plain CSS custom properties.
            </p>
            <pre>
                <code>{`Add a Tailwind v4 fluid spacing scale from 360px to 1440px.
Use 16px to 20px for the base step and apply fluid-s-m to the page gutters.`}</code>
            </pre>
            <p>
                To generate the scale yourself, run this from the installed{' '}
                <code>tailwind-spacing</code> skill directory.
            </p>
            <pre>
                <code>{`node scripts/tailwind-spacing.mjs --min-base 16 --max-base 20 \\
  --ratio 1.25 --format v4`}</code>
            </pre>
            <p>
                The <Link href="/tailwind-fluid-spacing">Tailwind fluid spacing guide</Link> shows
                how to use the output.
            </p>

            <h2>When should you use the fix-spacing skill?</h2>
            <p>
                Use <code>fix-spacing</code> when padding or gaps vary across components. It uses
                font sizes, rendered lines and nested boxes to calculate padding and gaps in
                Tailwind classes, px or rem.
            </p>
            <pre>
                <code>
                    Fix the padding in the stats cards and check the gaps between labels and values.
                </code>
            </pre>
            <p>
                See the worked examples in the{' '}
                <Link href="/how-to-determine-spacing">UI spacing guide</Link>.
            </p>

            <h2>When should you use the nested-radius skill?</h2>
            <p>
                Use <code>nested-radius</code> when rounded corners don’t line up. It measures the
                inset between boxes, subtracts it from the outer radius and suggests CSS lengths or
                Tailwind classes.
            </p>
            <pre>
                <code>Make the corners of the settings panel concentric with the card.</code>
            </pre>
            <p>
                Try the calculator in the{' '}
                <Link href="/nested-border-radius">nested border radius guide</Link>. The skills are
                available in the{' '}
                <Link href={`${site.github}/tree/master/skills`}>CSS Clamp repository</Link>.
            </p>

            <div className="not-prose mt-16">
                <Faq title="What else should you know about the agent skills?" items={faq} />
            </div>
        </Prose>
    );
};

export const metadata: Metadata = pageMetadata({
    title: 'CSS Clamp Agent Skills for Fluid CSS and Tailwind Spacing',
    description,
    path: '/agent-skills',
});

export default Page;
