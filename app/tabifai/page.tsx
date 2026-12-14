import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';

export const metadata: Metadata = {
  title: 'Tabifai Pricing & Credits Calculator',
  description:
    'Tabifai builds self-healing AI web scrapers from one sentence: $0 trial, Pro $49/mo, Business $399/mo. Credits calculator plus vs Apify and Firecrawl.',
  alternates: { canonical: '/tabifai/' },
};

const faqs = [
  {
    q: 'What is Tabifai?',
    a: 'Tabifai is an AI web-scraping service that launched on Product Hunt on 12 December 2026, finishing #3 Product of the Day with 142 votes. You describe the dataset you want in plain English — product prices, business leads, listings — and its AI agents build the scraper (Python/Playwright, tested in a sandbox), collect the rows into a table you review and approve, and keep it running on a schedule. The pitch is maintenance: when a target site changes and a run fails or comes back thin, Tabifai says the assistant finds the cause, repairs the scraper, reruns it and tells you what it did. That self-healing loop is a vendor claim; it was not independently tested for this page, so test it on your own target sites during the trial.',
  },
  {
    q: 'How much does Tabifai cost?',
    a: 'Pricing is credit-based, checked 13 December 2026. The free trial is $0 with 1,000 credits, 2 datasets, 30 rows and daily, weekly or monthly runs — a preview, not a production tier. Pro is $49 a month for 30,000 credits, 20 datasets, 50,000 rows, 5 members and hourly runs. Business is $399 a month for 300,000 credits, unlimited datasets, 500,000 rows, unlimited members and cron schedules. Yearly plans get two months free, and top-up credit packs never expire. Every plan includes every scraper, model and data tool, and runs spend credits for what they actually used.',
  },
  {
    q: 'What does a Tabifai credit buy?',
    a: 'One credit balance covers everything a run touches: the AI models, sandboxes, browsers and 100+ built-in data sources and enrichment tools (such as email finders and maps APIs), so you do not bring your own API keys for those. Tabifai says you see a tool’s price before a scraper uses it. The honest caveat: credits are harder to forecast than a per-row or per-page price, because a repair loop, a heavy browser session or an enrichment call all draw from the same pool. At full utilisation Pro works out to about $1.63 per 1,000 credits and Business about $1.33 per 1,000 — but what a credit buys on your sites is exactly what the 1,000-credit trial is for measuring.',
  },
  {
    q: 'Tabifai vs Apify vs Firecrawl — which fits?',
    a: 'They sell different layers. Firecrawl is a web-data API for agents you build yourself: 1 credit per basic page, Free 1,000 credits a month, Hobby $19, Standard $99 for 100,000 credits — predictable per-page pricing, but you write and maintain the logic. Apify is a marketplace of ready-made Actors plus your own: plans are prepaid usage (Free $5, Starter $19, Scale $199, Business $999) spent on compute units at $0.20 down to $0.13 per GB-RAM-hour, proxies and Actor fees — powerful and flexible, but you assemble and babysit the pipeline. Tabifai sells the maintained dataset itself: describe it, approve the rows, and the repair loop is the product. If your pain is “my scraper keeps breaking and I keep fixing selectors”, Tabifai is aimed at you; if your pain is raw page volume into your own agent, Firecrawl’s per-page math is easier to budget; if you need a specific ready-made scraper at scale, Apify’s store is hard to beat.',
  },
  {
    q: 'Where does the data go?',
    a: 'Datasets sync out to Google Sheets, Postgres (SQL databases generally), webhooks and MCP, so an agent or a spreadsheet can consume them without you exporting CSVs by hand. Scheduled runs are meant to add only what is new or changed rather than re-collecting everything, which is what makes hourly or cron schedules affordable in credits — again, verify the diffing behaviour on your own dataset before relying on it for change detection.',
  },
  {
    q: 'What are the risks and limits?',
    a: 'Three. First, self-healing is unproven at launch: a layout change it can patch is different from a serious anti-bot wall, and guarded sites may still block collection. Second, login-gated scraping carries terms-of-service risk on the target site that no repair loop removes — check what you are allowed to collect. Third, credit forecasting: a dataset that is cheap on a static site can get expensive if repairs, browser sessions and enrichment calls stack up, so set expectations from a measured trial run, not from the plan table. This page is an independent guide, not affiliated with Tabifai.',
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
  headline: 'Tabifai Pricing & Credits Calculator',
  description:
    'What Tabifai costs ($0 trial, Pro $49/month, Business $399/month), a credits calculator, how its self-healing scraper loop is supposed to work, and how it compares with Apify and Firecrawl.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-13',
  dateModified: '2026-12-13',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Tabifai · 12 Dec 2026</p>
      <h1>Tabifai: Self-Healing AI Scrapers, Pricing and Credits Calculator</h1>
      <p className="lead">
        Every scraper eventually breaks: a site ships a redesign, your selectors
        point at nothing, and the dataset quietly goes stale. Tabifai, which
        launched on Product Hunt on 12 December 2026 and finished #3 Product of
        the Day, is built around that moment. Describe the dataset in one
        sentence, its AI agents build and sandbox-test the scraper, you approve
        the rows — and when the site changes, it repairs the scraper and reruns
        it. Pro is $49 a month. This page breaks down the credit pricing, gives
        you a calculator, and compares it honestly with Apify and Firecrawl.
      </p>

      <div className="prose">
        <h2>Tabifai credits calculator</h2>
        <p>
          Credits are the unit that matters and the hardest to predict, so start
          from a measured trial run: note how many credits one run of your
          dataset actually spends, then scale it here. The calculator checks
          credits, datasets and rows against the three published plans.
        </p>
        <Calculator />

        <h2>Tabifai pricing</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Price</th><th>Credits</th><th>Datasets</th><th>Rows</th><th>Schedules</th></tr>
          </thead>
          <tbody>
            <tr><td>Free trial</td><td>$0</td><td>1,000</td><td>2</td><td>30</td><td>Daily / weekly / monthly</td></tr>
            <tr><td>Pro</td><td>$49/mo</td><td>30,000/mo</td><td>20</td><td>50,000</td><td>Hourly</td></tr>
            <tr><td>Business</td><td>$399/mo</td><td>300,000/mo</td><td>Unlimited</td><td>500,000</td><td>Cron</td></tr>
          </tbody>
        </table>
        <p>
          Yearly billing gets two months free; top-up packs never expire; Pro
          includes 5 members and Business unlimited members. Every plan includes
          every scraper, model and data tool — including 100+ built-in data
          sources and enrichment tools you would otherwise need your own API
          keys for — and runs spend credits for what they actually used, with
          tool prices shown before a scraper uses them. Worked example: a
          dataset that spends 250 credits a run, refreshed every 6 hours, is
          about 30,000 credits a month — exactly the Pro allowance, with no
          headroom for repair loops. Budget headroom, not just the happy path:
          the month a target site redesigns is the month credits spike.
        </p>

        <h2>How the self-healing loop is supposed to work</h2>
        <p>
          You describe the data; agents find sources, write Python/Playwright
          scrapers, test them in a sandbox and fill the table. You review and
          approve rows before they land. Scheduled runs add only what is new or
          changed. When a run fails or returns suspiciously few rows, the
          assistant diagnoses the layout change, patches the scraper, reruns it
          and reports what it did — turning scraper maintenance from a ticket
          you file into a log you review. Results sync to Google Sheets,
          Postgres, webhooks or MCP for your own agents.
        </p>
        <p>
          Read that as a vendor claim, not a tested fact: this guide did not run
          Tabifai hands-on. A selector patch is plausible for an agent to make;
          a serious anti-bot defence or a login wall is a different problem,
          and scraping behind a login carries target-site terms-of-service risk
          regardless of who maintains the script. The 1,000-credit trial exists
          precisely to test the loop on your ugliest target site before Pro.
        </p>

        <h2>Tabifai vs Apify vs Firecrawl</h2>
        <table>
          <thead>
            <tr><th></th><th>Tabifai</th><th>Apify</th><th>Firecrawl</th></tr>
          </thead>
          <tbody>
            <tr><td>You buy</td><td>A maintained dataset</td><td>Actors + compute</td><td>Pages as Markdown/JSON via API</td></tr>
            <tr><td>Entry paid plan</td><td>Pro $49/mo, 30,000 credits</td><td>Starter $19/mo prepaid usage</td><td>Hobby $19/mo, 5,000 credits</td></tr>
            <tr><td>Unit math</td><td>Credits cover AI, sandbox, browser, data tools</td><td>Compute units $0.20–$0.13 per GB-RAM-hour + proxies/fees</td><td>1 credit per basic page</td></tr>
            <tr><td>Who fixes breakage</td><td>Tabifai’s repair loop (vendor claim)</td><td>You (or the Actor author)</td><td>You</td></tr>
            <tr><td>Best for</td><td>“Keep this table fresh, don’t page me”</td><td>Ready-made scrapers at scale</td><td>Feeding your own agent live web data</td></tr>
          </tbody>
        </table>
        <p>
          Apify figures: Free $5 prepaid usage, Starter $19, Scale $199,
          Business $999, spent on compute units, proxies, storage and Actor
          fees. Firecrawl figures: Free 1,000 credits a month, Standard $99 for
          100,000 credits, Growth $399, Scale $749, with structured JSON adding
          credits per page. Neither is a like-for-like price comparison —
          Tabifai’s credits bundle the AI and the maintenance, which is either
          the whole value or an expensive abstraction, depending on how often
          your scrapers actually break.
        </p>

        <h2>Who should try it, and who should skip</h2>
        <ul>
          <li><strong>Your scrapers break monthly</strong> — price monitoring, lead lists, listing trackers: the repair loop is aimed at exactly your maintenance bill. Trial it on the site that breaks most.</li>
          <li><strong>You need enrichment without five API keys</strong> — the bundled 100+ data sources are part of the credit pool, not separate subscriptions.</li>
          <li><strong>You want raw pages for your own agent</strong> — Firecrawl’s 1-credit-per-page math is easier to budget, and you keep control of the logic.</li>
          <li><strong>You need a specific scraper at volume</strong> — Apify’s Actor store and compute pricing are built for that; a maintained-dataset abstraction adds cost you may not need.</li>
          <li><strong>Skip for now if</strong> your targets are heavily anti-bot-guarded or login-gated and you have not checked the terms — no vendor claim overrides that.</li>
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
          <li>Tabifai official site and pricing (tabifai.com) and Product Hunt launch, 12 December 2026, as read in launch coverage checked 12–13 December 2026: describe a dataset in plain English, AI agents build Python/Playwright scrapers in a sandbox, you approve the rows, scheduled runs add only new or changed data, and the assistant repairs and reruns scrapers when sites change; 100+ built-in data sources with no own API keys; exports to Sheets, Postgres, webhooks and MCP; free trial $0 (1,000 credits, 2 datasets, 30 rows), Pro $49/month (30,000 credits, 20 datasets, 50,000 rows, 5 members, hourly runs), Business $399/month (300,000 credits, unlimited datasets, 500,000 rows, unlimited members, cron schedules); yearly plans get two months free, top-up packs never expire.</li>
          <li>Daily keyword-mining report, 13 December 2026: Tabifai Top1 — Product Hunt 12 December #3, 142 votes, 38 comments; competition medium (estimate; no direct SERP re-check was done in this run, Google direct reads are blocked by the /sorry wall).</li>
          <li>Apify pricing as read in December 2026 coverage of apify.com/pricing: Free $5 prepaid usage, Starter $19, Scale $199, Business $999; compute units $0.20 (Free/Starter), $0.16 (Scale), $0.13 (Business) per GB-RAM-hour.</li>
          <li>Firecrawl pricing page (firecrawl.dev/pricing), read December 2026: Free 1,000 credits/month, Hobby $19 (5,000 credits), Standard $99 (100,000), Growth $399 (500,000), Scale $749 (1,000,000); 1 credit per basic page, structured formats add credits.</li>
          <li>Unconfirmed and deliberately not asserted here: hands-on self-healing success rates (not tested for this page), top-up pack prices, and behaviour on heavily anti-bot-guarded or login-gated sites.</li>
        </ul>
        <p><em>Data checked: 2026-12-13. Pricing and limits change — re-check Tabifai’s pricing page before budgeting. Independent guide, not affiliated with Tabifai.</em></p>

        <h2>Related tools</h2>
        <p>
          Budgeting the agent that consumes the data? Use the{' '}
          <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link>{' '}
          for multi-turn loop costs, or the{' '}
          <Link href="/ai-token-cost-calculator">AI token cost calculator</Link>{' '}
          for per-call totals at your own rates. Checking what an MCP data
          source costs your context window? Try the{' '}
          <Link href="/mcp-server-context-window-cost">MCP context cost calculator</Link>.
        </p>
      </div>
    </div>
  );
}
