import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';

export const metadata: Metadata = {
  title: 'Sitepeel: Website to DESIGN.md Guide',
  description:
    'Sitepeel measures any website into a DESIGN.md and clone prompt for Claude Code or Cursor: 6 tools free, 9 with 5 free uses, lifetime access, no subscription.',
  alternates: { canonical: '/sitepeel/' },
};

const faqs = [
  {
    q: 'What is Sitepeel?',
    a: 'Sitepeel (sitepeel.dev) is a set of free website tools plus a Chrome extension that measures a real website — its colors, fonts, spacing and assets — and packages the result for an AI coding agent: a DESIGN.md written spec of the visual style, a clone prompt that rebuilds the page in Cursor, Claude Code, Lovable or v0, or clean HTML and CSS with the page’s images. It surfaced on Product Hunt on 13 December 2026. The extension puts 15 tools in one dock on any page you have open, including pages behind a login and your own staging site, where a paste-a-link generator cannot reach. It is not related to Site Peel (sitepeel.io), a website content audit tool.',
  },
  {
    q: 'What is free, and what does lifetime access cost?',
    a: 'The website tools are free to start with no sign-in, and the extension is free to install for Chrome, Edge and Brave on desktop. With a free account, six extension tools are free for good: Colors, Fonts, Measure, Screenshot, Tech stack and the AI slop checker. The other nine — Inspect, Clone page, Clone prompt, Design MD, Extract assets, Edit text, Responsive viewer, Swap fonts and Move & delete — each come with 5 free uses, where a use is one finished run on a page. Lifetime access unlocks every tool with no limits, unlimited clone prompts, DESIGN.md files and asset downloads, a saved library and future updates, for one payment with no subscription. Third-party launch coverage reported $29 one-time on 13 December 2026; Sitepeel’s own static pages do not publish the figure, so check the price at checkout before deciding. Note the refund line: Sitepeel says it does not offer voluntary refunds after purchase, which is exactly why the free uses exist.',
  },
  {
    q: 'How is this different from a DESIGN.md template collection or a CSS inspector?',
    a: 'Template collections (such as awesome-design-md-style libraries of ready-made brand files — Sitepeel itself offers 409 ready-made brand files) give you a spec someone else wrote for a famous site. Sitepeel measures the page in front of you, including a competitor’s new landing page, a client’s staging build or a dashboard behind your login, and writes the spec from what it actually finds. Against CSS inspectors like CSS Peeper or Hoverify, Sitepeel’s own comparison says it adds the AI handoff — clone prompt and DESIGN.md — plus page export, an AI slop checker and free website tools, while others lead on Tailwind export or SEO checks. If all you need is a font name or a hex code, the free tools already cover it; the paid layer is the agent-ready export.',
  },
  {
    q: 'Can my AI coding agent use Sitepeel directly?',
    a: 'Yes. Sitepeel offers a free MCP server you can add to Claude Code, Cursor, Codex or VS Code, so the agent can pull any public site’s DESIGN.md, clone prompt, AI slop check, files, fonts, colors and tech stack itself instead of waiting for you to paste them. No AI key is required for clone prompts or Design MD — they work without an AI provider, though you can connect your own provider for AI-written prompts, with its usage charges separate. A generated DESIGN.md can also be saved as a skill for Claude Code, Codex or Cursor, which is the durable form: measure once, reuse on every page you build in that style.',
  },
  {
    q: 'Is it legal to clone a website’s design this way?',
    a: 'Measuring is not the same as reusing. Sitepeel itself is plain about the boundary: a generated DESIGN.md is an independent measurement of a public page, not the site’s official design system and not made or approved by the site’s owner, and you need permission to reuse what you extract. Clone page saves a snapshot — HTML, styles and images as your browser shows them, without the backend, database or sign-in. Using measurements (spacing scale, type sizes, color roles) as reference for your own original build is the intended workflow; lifting a site’s logo, copy, images or brand identity into a commercial product is where you cross the line, and no tool’s export changes that.',
  },
  {
    q: 'What are the limits?',
    a: 'It is a Chromium tool: Chrome, Edge and Brave on desktop, and browser settings pages and extension stores cannot be inspected. The free website tools also work on phones, but the dock experience is desktop. Free uses belong to your account, so reinstalling or changing computers does not reset them. The AI slop checker is labelled beta. And the honest launch-week caveat: this guide is researched from Sitepeel’s official pages and launch coverage checked 14 December 2026, not hands-on testing — spend your 5 free Design MD runs on the reference sites you actually build from and judge the output against your own eye before paying.',
  },
];

const faqJson = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const articleJson = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Sitepeel: Website to DESIGN.md Guide',
  description:
    'How Sitepeel turns any website into a DESIGN.md and clone prompt for Claude Code, Cursor and Codex, what is free (6 tools for good, 9 with 5 free uses each), what lifetime access includes, and the copyright line for extracted designs.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-14',
  dateModified: '2026-12-14',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Sitepeel · 13 Dec 2026</p>
      <h1>Sitepeel: Turn Any Website Into a DESIGN.md Your Agent Can Follow</h1>
      <p className="lead">
        Coding agents are good at building pages and bad at guessing taste:
        tell Claude Code or Cursor to “make it look like that site” and you get
        an approximation of a screenshot. Sitepeel, which surfaced on Product
        Hunt on 13 December 2026, replaces the guessing with measurement — it
        opens a real website, reads its colors, fonts, spacing and assets, and
        hands your agent a DESIGN.md spec, a clone prompt, or clean HTML. Six
        of its 15 extension tools are free for good; the rest come with 5 free
        uses each, and lifetime access is one payment instead of another
        subscription.
      </p>

      <div className="prose">
        <h2>Free-allowance calculator: when does lifetime pay?</h2>
        <p>
          The pricing question is really a usage question. The free tier is
          generous but finite — 5 finished runs per paid tool, tied to your
          account — so estimate how fast you burn it before deciding whether
          lifetime access is worth it.
        </p>
        <Calculator />

        <h2>What is free, tool by tool</h2>
        <table>
          <thead>
            <tr><th>Tier</th><th>Tools</th><th>Limit</th></tr>
          </thead>
          <tbody>
            <tr><td>Free for good (free account)</td><td>Colors, Fonts, Measure, Screenshot, Tech stack, AI slop checker (beta)</td><td>No limit</td></tr>
            <tr><td>5 free uses each</td><td>Inspect, Clone page, Clone prompt, Design MD, Extract assets, Edit text, Responsive viewer, Swap fonts, Move &amp; delete</td><td>5 finished runs per tool, then lifetime access</td></tr>
            <tr><td>Website tools</td><td>All 9 website tools, including the DESIGN.md generator and clone prompts</td><td>Free to start, no sign-in; lifetime makes them unlimited</td></tr>
            <tr><td>Lifetime access</td><td>All 15 extension tools + unlimited website tools, asset downloads, saved library, future updates</td><td>One payment, no subscription</td></tr>
          </tbody>
        </table>
        <p>
          Worked example: you rebuild a landing page every week and run Design
          MD plus Clone prompt on two reference sites each time — about 16 paid
          runs a month across two tools, so your 10 free runs across those
          tools last under three weeks. At the $29 one-time figure reported in
          launch coverage, a year of that pace is roughly 180 runs beyond the
          free allowance, or about $0.16 a run. If instead you measure a
          reference site once a quarter, the free tier is all you will ever
          need — stay free. One pricing honesty note: Sitepeel’s static pages
          say “see the price” rather than publishing the figure, and it states
          plainly that voluntary refunds are not offered after purchase, so
          treat the checkout price as the real one and the free runs as your
          evaluation.
        </p>

        <h2>How it works</h2>
        <p>
          Install from the Chrome Web Store (Chrome, Edge and Brave on
          desktop), pin the icon, open any site and click: the tools dock at
          the bottom of the page. Because they run on the page you have open,
          they work on dashboards, staging sites and localhost builds behind
          your login — the places a paste-a-link generator cannot reach.
          Inspect shows any element’s HTML and CSS, font, colors and box, with
          tabs for prompt, code, asset, font, colors and box, and copies real
          files to your clipboard (a PNG, not a link; clean SVG code Figma
          turns into vectors). Design MD writes the page’s colors, fonts and
          spacing as a DESIGN.md you can save as a skill for Claude Code, Codex
          or Cursor. Swap fonts previews 2,100+ fonts live on the page; the AI
          slop checker scores how AI-made a page looks, marks every tell, and
          from a score of 40 offers a fix prompt. For agents, the free MCP
          server lets Claude Code, Cursor, Codex or VS Code fetch a public
          site’s DESIGN.md, clone prompt, fonts, colors and tech stack
          directly. No AI key is needed for the exports themselves.
        </p>

        <h2>Sitepeel vs templates and CSS inspectors</h2>
        <table>
          <thead>
            <tr><th></th><th>Sitepeel</th><th>Ready-made DESIGN.md libraries</th><th>CSS inspectors (CSS Peeper, Hoverify)</th></tr>
          </thead>
          <tbody>
            <tr><td>Source</td><td>Measures the page in front of you, incl. behind a login</td><td>Pre-written specs for famous brands</td><td>The element you click</td></tr>
            <tr><td>Output</td><td>DESIGN.md, clone prompt, HTML/CSS, assets, MCP</td><td>A Markdown file to copy</td><td>CSS values, colors, fonts</td></tr>
            <tr><td>Price shape</td><td>Free tier, then one-time lifetime</td><td>Usually free</td><td>Free or subscription, varies</td></tr>
            <tr><td>Best for</td><td>“Build like this exact page, agent”</td><td>Starting from a known brand’s system</td><td>Quick one-element checks</td></tr>
          </tbody>
        </table>
        <p>
          The categories overlap more than they compete: Sitepeel itself offers
          409 ready-made brand files alongside the generator, and its own
          comparison concedes other inspectors lead on Tailwind export or SEO
          checks. The differentiator is the handoff — a measured spec your
          agent can follow on the next ten pages, not a hex code you paste
          once.
        </p>

        <h2>The copyright line</h2>
        <p>
          Sitepeel states it plainly, and it is worth repeating: a generated
          DESIGN.md is an independent measurement of a public page, not the
          site’s official design system, and not made or approved by the
          site’s owner. Clone page is a snapshot of what your browser renders
          — no backend, database or sign-in — and you need permission to reuse
          what you extract. Use the measurements (spacing, type scale, color
          roles) as reference for an original build; do not ship another
          site’s logo, copy, images or brand identity as your own. The tool
          makes measurement effortless, which makes the judgement call more
          yours, not less.
        </p>

        <h2>Who should try it, and who should skip</h2>
        <ul>
          <li><strong>You build sites with an agent weekly</strong> — reference-driven work is exactly the loop: measure, hand over the DESIGN.md, build. The free runs will tell you within a fortnight whether lifetime pays.</li>
          <li><strong>You redesign or audit client sites</strong> — staging and behind-login pages are reachable, and Colors/Fonts/Measure/Tech stack are free for good.</li>
          <li><strong>You only need a font or a color occasionally</strong> — the six free tools already cover you; do not pay for exports you will not use.</li>
          <li><strong>You want Tailwind classes or SEO checks first</strong> — by Sitepeel’s own comparison, other inspectors lead there; check those before committing.</li>
          <li><strong>Skip the clone-and-ship idea</strong> — if the plan is republishing someone else’s page, assets and copy, that is a rights problem no export format fixes.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>Sitepeel official extension page (sitepeel.dev/extension), read 14 December 2026: 15 tools in one dock, six free for good (Colors, Fonts, Measure, Screenshot, Tech stack, AI slop checker), nine with 5 free uses each (Inspect, Clone page, Clone prompt, Design MD, Extract assets, Edit text, Responsive viewer, Swap fonts, Move &amp; delete); free to install for Chrome, Edge and Brave on desktop; works on pages behind a login; lifetime access one payment, no subscription, figure not published on static pages; no voluntary refunds after purchase; free MCP server for Claude Code, Cursor, Codex and VS Code; not related to sitepeel.io.</li>
          <li>Sitepeel DESIGN.md generator page (sitepeel.dev/design-md), read 14 December 2026: free generator for any website, 409 ready-made brand files, extension Design MD works behind a login and can be saved as a skill for Claude Code, Codex or Cursor.</li>
          <li>Launch coverage checked 13–14 December 2026 (daily keyword-mining report, 14 December 2026; Wavel and Nicheloom listings; dev.to researched analysis, explicitly not hands-on testing): Product Hunt surfacing 13 December 2026, lifetime access reported at $29 one-time, free tier five uses per tool with six tools permanently free. The $29 figure is third-party-reported, not confirmed on Sitepeel’s static pages.</li>
          <li>Unconfirmed and deliberately not asserted here: hands-on output quality of generated DESIGN.md files (not tested for this page), the exact lifetime price in your region at checkout, and Product Hunt vote counts.</li>
        </ul>
        <p><em>Data checked: 2026-12-14. Pricing and limits change — re-check Sitepeel’s pricing at checkout before paying. Independent guide, not affiliated with Sitepeel.</em></p>

        <h2>Related tools</h2>
        <p>
          Writing the instructions your agent follows alongside the DESIGN.md?
          Validate them with the{' '}
          <Link href="/agents-md-validator">AGENTS.md validator</Link>, or read
          the <Link href="/agents-md-guide">AGENTS.md guide</Link> first.
          Budgeting the build itself? Use the{' '}
          <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link>{' '}
          for multi-turn loop costs.
        </p>
      </div>
    </div>
  );
}
