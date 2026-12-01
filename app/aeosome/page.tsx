import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AEOsome: Get Your Products Recommended by AI',
  description:
    'AEOsome monitors whether ChatGPT and Google AI Mode recommend your products, audits the pages they read, and gives prioritized fixes. Shopify and WooCommerce, one-click setup.',
  alternates: { canonical: '/aeosome/' },
};

const faqs = [
  {
    q: 'What is AEOsome?',
    a: 'AEOsome is an answer engine optimization (AEO) platform built only for eCommerce. It helps online stores get their products recommended when shoppers ask AI assistants like ChatGPT and Google AI Mode what to buy. It launched on Product Hunt on 30 November 2026 and finished #4 that day. The team previously built SilFer Bots, launched in 2020, which more than 1,500 Shopify and WooCommerce stores used for Messenger marketing.',
  },
  {
    q: 'What do the four steps — Monitor, Audit, Optimize, Verify — actually do?',
    a: 'Monitor asks ChatGPT and Google AI Mode the questions shoppers ask about each of your products, and shows whether your product is named and which products are picked instead. Audit reads each product page the way an AI engine does and scores it — in the example store on the homepage, the Women\u2019s Fell Lounger page scores 86 out of 100. Optimize writes the exact change each product needs, most important first; on Shopify you can apply fixes straight from AEOsome. Verify asks the same questions again after a fix, to see whether the product is now recommended.',
  },
  {
    q: 'Which AI engines and store platforms does AEOsome support?',
    a: 'It tracks ChatGPT and Google AI Mode — the two engines that show shoppers product cards they can buy from. AEOsome says it adds another engine only once that engine returns products, because a visibility number for an engine that shows none would be a guess; Microsoft Copilot and Perplexity are listed as coming soon. It supports Shopify and WooCommerce, both with a one-click integration. WooCommerce stores sync by approving access or pasting a read-only API key; one-click field updates are Shopify only.',
  },
  {
    q: 'How is AEOsome different from traditional SEO tools?',
    a: 'Traditional SEO tools track keyword rankings on search engines. AEOsome tracks product recommendations inside AI answer engines, where the shopper asks a question and the assistant picks a few products. Its own research, the AI Shopping Visibility Study 2026, analyzed 30,855 AI shopping answers. One finding from the launch post: when the team asked four AI assistants the same shopping questions, only 1.6% of questions got products shown on all four — each assistant picks different products, so appearing in one says nothing about the others.',
  },
  {
    q: 'What are ACP and UCP, and can I check them for free?',
    a: 'ACP (Agentic Commerce Protocol, from OpenAI and Stripe) is how ChatGPT reads a product feed and sends the shopper to buy. UCP (Universal Commerce Protocol, from Google with Shopify) is a checkout profile a store publishes so Google\u2019s shopping agents, such as AI Mode, can buy from it. AEOsome\u2019s ACP & UCP Readiness Check is free with no account: it reads up to 20 products from a public Shopify or WooCommerce catalog, checks whether robots.txt lets ChatGPT search in, whether Google\u2019s agents can find the checkout profile, and whether agents can read the store\u2019s policies, then emails the per-product report to an address at the store.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'The first scan takes 20 to 30 minutes after you connect your store, and the baseline visibility score and content gaps are ready when it finishes. Visibility improvements begin once your content updates are crawled by the answer engines, which typically takes a few weeks — this is not an overnight fix. AEOsome also sends a daily email only on days when something moved: what changed, what to do, and what was proved.',
  },
  {
    q: 'How much does AEOsome cost?',
    a: 'There is a lifetime deal on AppSumo: the listing read on 1 December 2026 showed $89.10, and the Product Hunt launch post offers an extra 10% off with code PH10, valid until 7 December 2026, for the first 200 buyers. The AppSumo listing says you pay once and keep your plan for life, including ongoing improvements to the listed features, and you can move up to a higher tier at any time. Every plan, free included, comes with read-only API access, plus an MCP server and a CLI (npx @aeosome/cli). Per-tier subscription pricing on aeosome.com itself was not verified for this page — check the pricing page before paying.',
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
  headline: 'AEOsome: Get Your Products Recommended by AI',
  description:
    'What AEOsome monitors, how its four-step loop works, what it costs on AppSumo, and what to check free before paying — plus how it differs from site audits like Bifura and Dedica.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">AEOsome · 30 Nov 2026</p>
      <h1>AEOsome: Get Your Products Recommended by AI</h1>
      <p className="lead">
        Shoppers no longer type keywords into a search box — they ask ChatGPT or
        Google AI Mode what to buy, and the assistant picks a few products. If yours
        is not one of them, the shopper never sees it. AEOsome runs a four-step loop
        for eCommerce stores: Monitor whether AI assistants recommend each product,
        Audit the page they read, Optimize with a prioritized fix list, and Verify by
        asking again. It launched on Product Hunt on 30 November 2026 and finished #4
        that day. Shopify and WooCommerce connect in one click.
      </p>

      <div className="prose">
        <h2>What AEOsome does</h2>
        <p>
          AEOsome&rsquo;s pitch is narrow on purpose: it is built only for online
          stores, not for brands in general. The AppSumo listing puts it bluntly —
          there are now more than 100 AEO tools, almost all of them track whether a
          brand gets mentioned, and stores do not sell brand mentions, they sell
          products. So AEOsome works at the product level: for each product in your
          catalog, it asks the AI engines the questions shoppers ask, reads the
          product page the way the engine does, and tells you what to fix so the
          product gets picked.
        </p>
        <p>
          The loop has four steps. <strong>Monitor</strong> asks ChatGPT and Google
          AI Mode the shopper questions for each product and shows whether your
          product is named, at what rank, and which products are picked instead. In
          the example store on the homepage — Halden Outfitters, a US footwear store
          on Shopify that AEOsome built as a demo, not a customer — the Women&rsquo;s
          Fell Lounger is named in 6 of 6 answers over the last 7 days, at #1 on
          average. <strong>Audit</strong> reads each product page the way an AI
          engine does and scores it; the same example page scores 86 out of 100.
          <strong> Optimize</strong> writes the exact change each product needs,
          most important first, and on Shopify you can apply fixes straight from
          AEOsome. <strong>Verify</strong> asks the same questions again after a
          fix, to see whether the product is now recommended. Every morning you get
          one email when something moves — what changed, what to do, and what was
          proved — sent only on days with news.
        </p>
        <p>
          Around the loop sit a read-only API on every plan (free included), an MCP
          server and a CLI (<code>npx @aeosome/cli</code>) so you can read your
          store&rsquo;s status from an AI assistant or a script, and two free tools
          that need no account: the ACP &amp; UCP Readiness Check and an AI
          Visibility Checker. Agencies can manage several client stores from
          separate workspaces on the Agency plans.
        </p>

        <h2>Why it matters: the numbers behind the pitch</h2>
        <p>
          AEOsome&rsquo;s homepage cites two dated numbers from the people who
          measured them: traffic to retail sites from generative AI tools rose 693.4%
          year over year from 1 November to 31 December 2025 (Adobe, January 2026),
          and orders from AI searches on Shopify stores tripled year over year in Q2
          2026 (Shopify Q2 2026 earnings call, as reported by Retail TouchPoints,
          August 2026). Those are market numbers, not AEOsome results — they say
          shoppers are moving to AI answers, not that any one tool captures them.
        </p>
        <p>
          AEOsome&rsquo;s own research, the AI Shopping Visibility Study 2026,
          analyzed 30,855 AI shopping answers (the launch post rounds it to
          &ldquo;over 30,000&rdquo;). The headline finding from the launch post is
          that the engines disagree with each other: when the team asked four AI
          assistants the same shopping questions, only 1.6% of questions got
          products shown on all four. Each assistant picks different products, so a
          store that appears in ChatGPT may be invisible in Google AI Mode, and a
          single-engine score would mislead you. That is the whole reason AEOsome
          tracks two engines and says it will add another only once that engine
          returns buyable products.
        </p>
        <p>
          Say the limit plainly: none of this promises a recommendation. AEOsome
          measures whether an assistant names your product and helps you fix the
          page it reads. Whether the assistant picks you after the fix depends on
          the engine, the question, and your competitors&rsquo; pages — and the fix
          only shows up once the engines re-crawl your content, which typically
          takes a few weeks.
        </p>

        <h2>What it costs</h2>
        <table>
          <thead>
            <tr><th>Item</th><th>Price</th></tr>
          </thead>
          <tbody>
            <tr><td>ACP &amp; UCP Readiness Check (up to 20 products)</td><td>Free, no account</td></tr>
            <tr><td>AI Visibility Checker</td><td>Free, no account</td></tr>
            <tr><td>AppSumo lifetime deal</td><td>$89.10 as listed on 1 Dec 2026; code PH10 gives an extra 10% off until 7 Dec 2026, first 200 buyers</td></tr>
            <tr><td>Read-only API, MCP server, CLI</td><td>Included in every plan, free included</td></tr>
            <tr><td>Subscription tiers on aeosome.com</td><td>Not verified for this page — check the pricing page before paying</td></tr>
          </tbody>
        </table>
        <p>
          The AppSumo listing says you pay once and keep your plan for life,
          including ongoing improvements to the listed features, and you can move up
          to a higher tier at any time as your store grows. It also warns that new
          capabilities that cost more to run, such as deeper crawling, may be
          offered separately. The $89.10 figure is the AppSumo listing price read on
          1 December 2026; the PH10 code is a separate offer from the launch post,
          so confirm the final price at checkout rather than adding the two
          together from this page. The 7 December deadline and the first-200-buyers
          cap are both from the launch post — if either has passed, the deal terms
          may have changed.
        </p>

        <h2>AEOsome vs the rest of the GEO shelf</h2>
        <p>
          The GEO shelf is crowded — the AppSumo listing says more than 100 AEO
          tools exist — and the split that matters is what the tool actually
          measures. AEOsome measures product recommendations inside AI answers, for
          stores only. Two same-theme tools named in the 30 November 2026 keyword
          roundup are RunOctopus, which ran a 30-shopping-question test published 24
          November 2026, and xfix.ai, which publishes a Top 100 AI-ready stores
          list; neither was separately verified here, and no pricing is claimed for
          either. Other names on the shelf — LLMtel, CanItBuy, AEO Boost, AgentM —
          were named in the same roundup and were not separately verified either.
        </p>
        <p>
          The closest comparison on this site is not another store tool but the two
          site audits: <Link href="/bifura">Bifura</Link> fetches your site the way
          AI crawlers do and scores Agent readiness ($14 report), and{' '}
          <a href="https://hailuoai.org/dedica">Dedica</a> runs 125 checks across
          discovery, access, usability and payments ($30 fix kit). Both audit a
          site; neither asks an AI assistant shopper questions about your products
          or tracks whether your products get recommended. Pick Bifura or Dedica
          when the question is what an AI gets from your pages; pick AEOsome when
          the question is whether an AI recommends your products — and, if you run
          a store, run the free readiness check first, because it answers the
          buyability question before you pay anything.
        </p>

        <h2>Check the free tools before you pay</h2>
        <p>
          Before buying the lifetime deal, run the two free checks — they cover the
          questions that decide whether the paid loop can help you at all:
        </p>
        <ul>
          <li><strong>ACP &amp; UCP Readiness Check</strong> — can AI shopping agents find, buy from and trust your store? It reads up to 20 products from your public Shopify or WooCommerce catalog, checks whether robots.txt lets ChatGPT search in, whether Google&rsquo;s agents can find your checkout profile, and whether agents can read your policies. The per-product report is emailed to an address at your store.</li>
          <li><strong>AI Visibility Checker</strong> — does ChatGPT or Google AI Mode name your store at all? It asks the engines the questions your shoppers ask, from your store&rsquo;s address, and needs no card.</li>
          <li><strong>robots.txt and llms.txt</strong> — the same code checks Bifura runs: does robots.txt let the answer crawlers in instead of blocking them with a wildcard, and is there an llms.txt pointing at the pages that matter?</li>
          <li><strong>Product data completeness</strong> — descriptions, attributes, images, categories and identifiers are what agents compare you on; a product with thin data is never considered, however good the store looks.</li>
        </ul>
        <p>
          If the readiness check says agents cannot buy from your store, fix that
          first — monitoring recommendations for products an agent cannot sell is
          wasted money. If the visibility checker says no engine names you, the
          paid loop&rsquo;s audit and fix list is where the work starts.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Shopify and WooCommerce store owners</strong> — the only two platforms supported, and the only audience the product is built for. eCommerce founders, growth marketers and SEO teams are the named users.</li>
          <li><strong>Stores already seeing AI-driven traffic</strong> — if Adobe&rsquo;s and Shopify&rsquo;s numbers match your analytics, the question is no longer whether shoppers ask AI, but whether the answer names you.</li>
          <li><strong>Agencies managing several stores</strong> — separate workspaces per client store on the Agency plans, plus the API and CLI for scripted checks.</li>
          <li><strong>Not for:</strong> anyone not running a Shopify or WooCommerce store — the product is stores-only by design; anyone expecting a recommendation guarantee, or a result faster than the engines&rsquo; re-crawl cycle of a few weeks.</li>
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
          <li>AEOsome homepage (aeosome.com, read 1 December 2026): Monitor / Audit / Optimize / Verify loop; ChatGPT and Google AI Mode only; Shopify and WooCommerce one-click integration; Halden Outfitters example store (6 of 6 answers, average rank #1, page score 86/100, not a customer); ACP &amp; UCP Readiness Check (free, no account, up to 20 products); MCP, CLI and API on every plan; Adobe +693.4% generative-AI retail traffic (1 Nov–31 Dec 2025, Jan 2026); Shopify AI-search orders tripled year over year in Q2 2026 (earnings call via Retail TouchPoints, Aug 2026); FAQ answers as quoted on the page.</li>
          <li>Product Hunt, &ldquo;AEOsome: Helps stores get their products recommended by AI&rdquo; (producthunt.com/products/aeosome): published 30 November 2026, #4 that day; maker Vijay, co-founder and CEO; SilFer Bots launched 2020, 1,500+ Shopify and WooCommerce stores; research over 30,000 AI answers; only 1.6% of questions got products shown on all four assistants; AppSumo lifetime access with code PH10, extra 10% off until 7 December, first 200 buyers.</li>
          <li>AppSumo, &ldquo;AEOsome&rdquo; (appsumo.com/products/aeosome, read 1 December 2026): lifetime deal, listing price $89.10; study analyzed 30,855 AI shopping answers; Microsoft Copilot and Perplexity coming soon; agencies manage several stores from separate workspaces; pay once, keep the plan for life, tier upgrades available; deeper crawling may be offered separately.</li>
          <li>RunOctopus, xfix.ai, LLMtel, CanItBuy, AEO Boost and AgentM are named in the 30 November 2026 keyword roundup and were not separately verified; no claims about their pricing or features are made here. Subscription tier pricing on aeosome.com was not verified for this page.</li>
        </ul>
        <p><em>Data checked: 2026-12-01. Prices are launch prices and move — re-check AppSumo and aeosome.com before paying.</em></p>

        <h2>Related tools</h2>
        <p>
          If the question is what an AI gets from your pages rather than whether it
          recommends your products, read the{' '}
          <Link href="/bifura">Bifura guide</Link> — a free Agent readiness score
          in under a minute and a $14 full report. For a broad site audit with a
          fix kit, read the{' '}
          <a href="https://hailuoai.org/dedica">Dedica guide</a> — 125 checks and
          a $30 fix kit with instruction files for your coding agent. And if your
          coding agent needs better instruction files first, read the{' '}
          <Link href="/agents-md-guide">AGENTS.md guide</Link>.
        </p>
      </div>
    </div>
  );
}
