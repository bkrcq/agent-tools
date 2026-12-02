import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'returnmd: Serve Markdown to AI Agents',
  description:
    'returnmd is a free MIT middleware that shows which AI agents visit your site and serves them markdown instead of HTML. Install, the 329-agent index, and where it stops.',
  alternates: { canonical: '/returnmd/' },
};

const faqs = [
  {
    q: 'What is returnmd?',
    a: 'returnmd is a single MIT-licensed npm package that does two things: it shows which AI agents visit your website, and it serves those agents a markdown version of each page instead of the HTML humans get. Its npm description puts it plainly: "Serve markdown to AI agents and see who reads your site. Works with any framework that speaks Request and Response." It was built by Kunal Mishra and launched on Product Hunt on 2 December 2026.',
  },
  {
    q: 'How do AI agents get markdown instead of HTML?',
    a: 'Three ways, all in the same middleware. Content negotiation: an agent that sends Accept: text/markdown gets the markdown version. A .md route suffix: appending .md to a URL returns that page as markdown. Automatic agent routing: the middleware recognizes the visitor as an AI agent from its user agent and headers, and serves markdown without the agent asking. Human visitors keep getting regular HTML, with a claimed ~2 ms p50 overhead.',
  },
  {
    q: 'Which AI agents does it recognize?',
    a: 'The maker says the package classifies 329+ AI agents, including Claude Code, Cursor, ChatGPT, and Perplexity — covering coding agents, AI search crawlers, and on-demand assistants. The number is the vendor\u2019s claim, and the real test is whether the index keeps up as agents change their user agents and headers. The classification is what lets returnmd tell an on-demand assistant apart from a scheduled crawler, and that distinction is what the per-agent rules act on.',
  },
  {
    q: 'What can I do with the per-agent rules?',
    a: 'You can set regex-based rules per agent or agent group: return 403 to block an agent, 307 to redirect it, or keep serving the original HTML. Human traffic is not affected. That turns the tool from passive analytics into routing: block a crawler that adds nothing, redirect an agent to a cleaner page, or leave a trusted assistant on HTML. The rules are yours to write — returnmd does not decide which agents deserve access.',
  },
  {
    q: 'How is returnmd different from Cloudflare Markdown for Agents?',
    a: 'Cloudflare\u2019s feature does the same HTML-to-markdown conversion at the edge, but it requires proxied DNS and sits on paid plans — the Pro tier includes it. returnmd runs as middleware in your own application or edge runtime instead, so it works on any host: Next.js, Astro, SvelteKit, Vercel, Netlify, Cloudflare Workers, or any standard Request/Response runtime (Hono, Bun, Deno). The trade-off is that you run it yourself, including the sync that converts pages, while Cloudflare\u2019s version is a checkbox on their edge.',
  },
  {
    q: 'What are the limits?',
    a: 'Four, all from the launch coverage. Syncs cap at 250 changed pages per run, so a large site converts in batches. Only public pages are converted — the sync fetches them via ?__rmd=1 — so anything behind a login stays HTML. An uncached page falls back to HTML on the first agent hit while it converts asynchronously, so the first visitor does not get markdown. And as of 2 December 2026 the product site returnmd.com is still "under construction", so you install from npm (npm install returnmd) rather than reading official docs — there are none yet. The fit is docs and marketing sites; large dynamic catalogs are less seamless.',
  },
  {
    q: 'How much does returnmd cost?',
    a: 'Nothing — it is MIT-licensed and free, with no pricing page or paid tier as of 2 December 2026. The indirect price signal is Cloudflare: the same markdown conversion sits inside its paid plans, which is evidence site owners will pay for it. returnmd\u2019s own costs are the ones you carry: the middleware runs in your app or edge runtime, and the sync converts your pages.',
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
  headline: 'returnmd: Serve Markdown to AI Agents',
  description:
    'What returnmd does, how agents get markdown three ways, what the 329-agent index and per-agent rules cover, and the limits — plus how it differs from Cloudflare Markdown for Agents.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-02',
  dateModified: '2026-12-02',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">returnmd · 2 Dec 2026</p>
      <h1>returnmd: Serve Markdown to AI Agents</h1>
      <p className="lead">
        Client-side analytics like GA4 are going blind: coding agents and AI search
        engines fetch your pages server-side, and no browser session ever happens.
        returnmd is a single free MIT npm package that answers the two questions
        that follow — which AI agents are reading your site, and what are they
        getting? It classifies the visitor, serves agents a markdown version of
        each page instead of HTML, and logs the visit with cookie-free analytics.
        It launched on Product Hunt on 2 December 2026.
      </p>

      <div className="prose">
        <h2>What returnmd does</h2>
        <p>
          The pitch is one sentence from the package itself: &ldquo;Serve markdown to
          AI agents and see who reads your site.&rdquo; The middleware sits in front
          of your pages and classifies each visitor. Humans get the normal HTML.
          Recognized AI agents get a markdown version of the same page — smaller,
          cleaner, and cheaper for the agent to read. The maker claims a median
          97% page-size reduction for agents, and cached markdown served in 25–35
          ms, against ~2 ms p50 overhead for human visitors. Both numbers are
          vendor claims, not independently measured here.
        </p>
        <p>
          Alongside the conversion it keeps cookie-free analytics: which agents
          visited, which pages they read, and whether they were on-demand
          assistants or scheduled crawlers. That distinction matters, because the
          two behave differently — an assistant fetches a page to answer a user
          now, a crawler fetches it to index for later — and returnmd lets you
          route them differently instead of treating all bot traffic the same.
        </p>

        <h2>Three ways an agent gets markdown</h2>
        <p>
          The middleware does not rely on a single trigger. First,{' '}
          <strong>content negotiation</strong>: an agent that sends{' '}
          <code>Accept: text/markdown</code> gets markdown, the same mechanism
          Cloudflare uses at the edge. Second, a <strong>.md route suffix</strong>:
          appending <code>.md</code> to a URL returns that page as markdown, which
          is also how a human can check what an agent sees. Third,{' '}
          <strong>automatic agent routing</strong>: the middleware recognizes the
          visitor as an AI agent from its user agent and headers and serves
          markdown without being asked. The third is the one that does the daily
          work, because most agents do not send the markdown accept header yet.
        </p>
        <p>
          Behind the routing sits a classification index the maker says covers
          329+ AI agents, including Claude Code, Cursor, ChatGPT, and Perplexity.
          The index is the product&rsquo;s real asset: HTML-to-markdown conversion
          is becoming a built-in CDN checkbox, while keeping a current list of
          which user agents belong to which agent — as coding agents evolve their
          headers — is ongoing work. If the index goes stale, agents get misread
          or missed, so its freshness is the thing to watch after installing.
        </p>

        <h2>Per-agent rules: block, redirect, or leave alone</h2>
        <p>
          Analytics alone would make returnmd a dashboard. The per-agent rules
          make it a control point: you write regex-based rules per agent or agent
          group, and each rule does one of three things — return 403 to block the
          agent, 307 to redirect it, or keep serving the original HTML. Human
          traffic is untouched by all three. In practice that means you can block
          a crawler that scrapes without sending traffic back, redirect an agent
          to a page written for it, or leave a trusted assistant on the full HTML
          while everyone else gets markdown.
        </p>
        <p>
          The same middleware also generates the files agents look for when they
          are missing: <code>llms.txt</code>, <code>sitemap.xml</code>, and{' '}
          <code>robots.txt</code>. That is the same trio this site maintains by
          hand — an <code>llms.txt</code> pointing at the pages that matter, a
          sitemap listing them, and a robots file that lets the answer crawlers
          in. If your site has none of the three, returnmd creating them is a
          genuine shortcut; if you already maintain them, check what it generates
          before letting it overwrite yours.
        </p>

        <h2>What it costs</h2>
        <table>
          <thead>
            <tr><th>Item</th><th>Price</th></tr>
          </thead>
          <tbody>
            <tr><td>returnmd package</td><td>Free, MIT licence, no paid tier as of 2 Dec 2026</td></tr>
            <tr><td>Install</td><td><code>npm install returnmd</code></td></tr>
            <tr><td>Cloudflare Markdown for Agents (comparison)</td><td>In Cloudflare paid plans (Pro includes it); requires proxied DNS</td></tr>
            <tr><td>Your costs</td><td>Middleware runs in your app or edge runtime; sync converts your pages</td></tr>
          </tbody>
        </table>
        <p>
          There is no pricing to get wrong here — the package is free and the
          only money question is the comparison. Cloudflare puts the same
          conversion inside paid plans, which is indirect evidence that site
          owners will pay for it; returnmd gives it away and charges nothing.
          The cost you do carry is operational: the middleware runs on your
          infrastructure, and the page sync is yours to schedule.
        </p>

        <h2>Install it in minutes</h2>
        <p>
          The package works with any framework that speaks{' '}
          <code>Request</code> and <code>Response</code>, with a dedicated
          Next.js entry point (<code>returnmd/next</code>, peer dependency Next.js
          15 or later) and a CLI (<code>npx returnmd</code>). Named support
          covers Next.js, Astro, and SvelteKit, and named hosts cover Vercel,
          Netlify, and Cloudflare Workers; anything else that runs standard{' '}
          <code>Request</code>/<code>Response</code> — Hono, Bun, Deno — works
          the same way. Install with <code>npm install returnmd</code>, add the
          middleware, and run the sync to convert your public pages.
        </p>
        <p>
          One practical note before you install: as of 2 December 2026 the
          product site <code>returnmd.com</code> reads &ldquo;under
          construction&rdquo; — there is no official documentation site yet, and
          the domain itself was registered 27 December 2024, about a year before
          the product launched. The package on npm is the source of truth for
          now: version 0.7.0, MIT, and the README is whatever ships in the
          tarball. Check the installed files, not the homepage, when you want to
          know exactly what a version does.
        </p>

        <h2>Limits to know before installing</h2>
        <ul>
          <li><strong>250 changed pages per sync run.</strong> A large site converts in batches, not all at once.</li>
          <li><strong>Public pages only.</strong> The sync fetches pages via <code>?__rmd=1</code>; anything behind a login stays HTML.</li>
          <li><strong>First agent hit gets HTML.</strong> An uncached page falls back to HTML on the first agent visit while it converts asynchronously — the markdown arrives for the next visitor, not the first.</li>
          <li><strong>Docs and marketing sites fit best.</strong> The launch coverage is explicit: the tool suits docs and marketing sites, and is less seamless for large dynamic catalogs.</li>
          <li><strong>Vendor numbers are claims.</strong> The 329-agent count, the 97% median size reduction, and the 25–35 ms cached serve time all come from the maker and its launch coverage; none was independently measured for this page.</li>
          <li><strong>No official docs yet.</strong> returnmd.com is under construction as of 2 December 2026 — install and verify from the npm package.</li>
        </ul>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Docs and marketing-site owners</strong> — the fit the launch coverage names: public pages, moderate page counts, and a real question about which agents read them.</li>
          <li><strong>Teams outside Cloudflare</strong> — if your DNS is not proxied through Cloudflare, or you do not want a paid plan for one feature, returnmd brings the same conversion into your own middleware.</li>
          <li><strong>Sites already doing AI-visibility work</strong> — if you maintain an <code>llms.txt</code> and watch which crawlers visit, returnmd adds the analytics and the per-agent routing on top.</li>
          <li><strong>Not for:</strong> anyone expecting a guarantee of being cited by AI answers — serving markdown makes a page cheaper to read, it does not make an assistant recommend it; large dynamic catalogs, where the 250-page sync cap and the first-hit fallback bite hardest.</li>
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
          <li>npm, &ldquo;returnmd&rdquo; (npmjs.com/package/returnmd, read 2 December 2026): version 0.7.0, MIT licence, description &ldquo;Serve markdown to AI agents and see who reads your site. Works with any framework that speaks Request and Response.&rdquo;; exports for <code>returnmd</code> and <code>returnmd/next</code>; CLI binary <code>returnmd</code>; peer dependency Next.js 15+ (optional); keywords ai-agents, markdown, content-negotiation, analytics, llm, claude-code, cursor.</li>
          <li>AICrier, &ldquo;returnmd launches AI agent analytics, markdown middleware&rdquo; (aicrier.com, 1 December 2026): built by Kunal Mishra; 329+ AI agents including Claude Code, Cursor, ChatGPT, and Perplexity; Next.js, Astro, SvelteKit, Vercel, Netlify, Cloudflare Workers, and any standard Request/Response runtime (Hono, Bun, Deno); ~2 ms p50 overhead for humans, cached markdown in 25–35 ms, median 97% page-size reduction; Accept: text/markdown, .md suffixes, automatic agent routing; regex per-agent rules (403 block, 307 redirect, keep HTML); auto-generates llms.txt, sitemap.xml, robots.txt; cookie-free analytics; sync cap 250 changed pages per run; public pages only via ?__rmd=1; first-hit HTML fallback with async conversion.</li>
          <li>returnmd.com (read 2 December 2026): homepage reads &ldquo;under construction — please check back for an update soon&rdquo;; no documentation or pricing on the site. Domain returnmd.com registered 27 December 2024 (RDAP, via the 2 December 2026 keyword roundup).</li>
          <li>Product Hunt launch, 2 December 2026: the 2 December 2026 keyword roundup records returnmd launching on Product Hunt that day and finishing #15; the ranking was not directly re-checked here because the Product Hunt page returned 403 to a direct read.</li>
          <li>Cloudflare Markdown for Agents: requires proxied DNS and sits on paid plans, with Pro including it (AICrier launch coverage and the 2 December 2026 keyword roundup); the comparison figures are the launch coverage&rsquo;s, not a Cloudflare price-page re-check for this page.</li>
        </ul>
        <p><em>Data checked: 2026-12-02. Vendor numbers (329 agents, 97% size reduction, 25–35 ms) are the maker&rsquo;s claims — re-check the npm package and launch coverage before relying on them.</em></p>

        <h2>Related tools</h2>
        <p>
          If the question is what AI agents get from your pages, read the{' '}
          <Link href="/bifura">Bifura guide</Link> — a free Agent readiness
          score in under a minute and a $14 full report. If the question is what
          an agent may do after it reads them, read the{' '}
          <Link href="/graypass">GrayPass guide</Link> — a Brainprint check
          before sensitive actions, returning allow, verify again, hold, or deny.
          And if your coding agent needs better instruction files first, read the{' '}
          <Link href="/agents-md-guide">AGENTS.md guide</Link>.
        </p>
      </div>
    </div>
  );
}
