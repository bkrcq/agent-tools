import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Wellows 2.0: Get Cited by AI Answers',
  description:
    'Wellows 2.0 tracks whether ChatGPT, Gemini, Perplexity, and Google AI cite your brand, then hands you the fix. KIVA and OPTA agents, pricing, and limits.',
  alternates: { canonical: '/wellows/' },
};

const faqs = [
  {
    q: 'What is Wellows 2.0?',
    a: 'Wellows 2.0 is the December 2026 release of Wellows, an AI Visibility Platform for brands and agencies. It tracks, every day, whether ChatGPT, Gemini, Perplexity, Google AI Overviews, and Google AI Mode cite your brand — and whether the pages they cite are yours. The headline metric is the Citation Score, and the work is organized as See, Craft, Proof, Sell: find where you stand, fix the content, prove the movement, and sell the loop to clients. It launched on Product Hunt on 2 December 2026, collecting about 220 upvotes in its first day.',
  },
  {
    q: 'What is a Citation Score?',
    a: 'Wellows draws a line most visibility tools do not: a mention is not a citation. A citation is a real source the AI pulled from to build its answer, and the score follows the citations, not the mentions. The homepage puts it as "Citations are the cause. Your Citation Score is the effect." That is also why the score can move when a model update changes nothing about your site — the underlying answers changed. Daily tracking is the point: a shift surfaces the next day, down to the URL, so a change in the score has a date attached.',
  },
  {
    q: 'What do the KIVA and OPTA agents do?',
    a: 'KIVA is the writing agent. It drafts the page in-platform against your own Google Search Console data, "written to earn a citation rather than to exist" — the draft starts from the prompts and pages the tracking says matter, not from a generic content calendar. OPTA is the on-page agent: the vendor\u2019s directory listings describe it as continuously scanning pages for on-page issues that can affect visibility or user experience, the technical half to KIVA\u2019s content half. OPTA\u2019s detail comes from those listings rather than the Wellows homepage, which names KIVA and not OPTA.',
  },
  {
    q: 'How does Wellows pricing work?',
    a: 'By a balance of AI answers, not by seats, prompts, or projects. One prompt asked on one engine on one day costs one answer. Basic is $29 a month for 1,800 answers (about 12 prompts tracked daily on all five engines), Standard $97 for 6,500, Growth $249 for 18,000, and Scale $497 for 36,000. Every plan includes all five engines, unlimited prompts, projects, and seats, plus the Google Search Console integration and the WordPress plugin — nothing is held back to sell the next tier. There is a 7-day free trial, and a Black Friday code, CITED30, takes 30% off the first three months until 9 December 2026, 11:59 PM PT.',
  },
  {
    q: 'Which AI engines does Wellows track?',
    a: 'Five: ChatGPT, Gemini, Perplexity, Google AI Overviews, and Google AI Mode. The free AI Visibility Report covers four of them — ChatGPT, Google AI Overviews, Gemini, and Google AI Mode — in one run of about four minutes, with no card and no account. Tracking itself is daily, and the report keeps every run, so performance history is a record rather than a screenshot.',
  },
  {
    q: 'How is Wellows different from Writesonic or Peec?',
    a: 'On structure, not on a feature list. Wellows prices by one shared balance of AI answers and never gates an engine behind a tier, so the $29 plan reads the same five engines as the $497 plan. Its own pricing page compares that against the market: the next cheapest plan that runs five engines is $245 (Peec Essential, agency), and Writesonic Agency Starter at $250 lists nine engines but publishes no prompt limit, so it cannot be sized on the same basis. Those comparison figures are Wellows\u2019 own pricing-page comparison, not an independent price check — verify the competitor tiers before quoting them.',
  },
  {
    q: 'Does Wellows guarantee my brand gets cited?',
    a: 'No — and no page here should say otherwise. Wellows finds the answers you are missing, ranks the prompts and pages worth going after, drafts the content, and tracks whether the citation arrives. The vendor says the lift "shows up in weeks, not quarters" because tracking is daily, but a citation still depends on the AI engine re-reading and choosing your page. The honest test is the free AI Visibility Report: it shows what the engines say about your brand today, before any money changes hands.',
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
  headline: 'Wellows 2.0: Get Cited by AI Answers',
  description:
    'What Wellows 2.0 tracks across ChatGPT, Gemini, Perplexity, and Google AI, how the Citation Score and the KIVA and OPTA agents work, what the answer-balance pricing costs, and the limits.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-03',
  dateModified: '2026-12-03',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Wellows 2.0 · 2 Dec 2026</p>
      <h1>Wellows 2.0: Get Cited by AI Answers</h1>
      <p className="lead">
        Most AI visibility scores tell you what happened. Wellows 2.0 is built
        around a different claim: a mention is not a citation, and only the
        citation is work you can actually do something about. It tracks, every
        day, whether ChatGPT, Gemini, Perplexity, Google AI Overviews, and
        Google AI Mode cite your brand — then ranks the prompts and pages worth
        going after, drafts the content with its KIVA agent, and shows whether
        the citation arrived. It launched on Product Hunt on 2 December 2026.
      </p>

      <div className="prose">
        <h2>What Wellows 2.0 does</h2>
        <p>
          The problem it names is real enough: when someone asks an AI assistant
          a buying question, the answer cites somebody, and if it is not you, it
          is a competitor. Wellows watches five engines daily and keeps two
          separate checks for each prompt — where an answer names you outright,
          and where your domain sits inside the pages it cites without ever
          saying your name. The second check is the interesting one: an
          uncited citation still sends the model your words, and it is the
          half most tools never open.
        </p>
        <p>
          Everything circles one metric, the Citation Score, and one loop the
          site calls See, Craft, Proof, Sell: see where the score and your rank
          stand, craft the content that lifts them, prove the gains with
          day-by-day history, and — if you run an agency — sell the whole loop
          as a white-label service. Behind the loop sits an eight-step method,
          C.I.T.A.T.I.O.N.: chart the visibility gap against named competitors,
          investigate why they are cited, target the prompts and pages that
          matter, author content built to be cited, build trust through verified
          outreach, improve against daily signals, own the answer, and keep the
          numbers that prove the movement. The method is the vendor&rsquo;s own
          framing, not an independent standard — but it is a clearer statement
          of the work than a score alone.
        </p>

        <h2>KIVA and OPTA: the two agents</h2>
        <p>
          Two agents do the work under the score. <strong>KIVA</strong> is the
          writing agent, and the one the Wellows homepage names: it drafts the
          page in-platform against your own Google Search Console data, written
          to earn a citation rather than to exist. The draft starts from the
          prompts the tracking says matter, so the content plan is a ranked
          list of gaps, not a generic calendar. <strong>OPTA</strong> is the
          on-page agent: the vendor&rsquo;s directory listings describe it as
          continuously scanning pages for on-page issues that can affect
          visibility or user experience — technical audits and on-page health
          monitoring, the other half of the loop. Note the sourcing split: KIVA
          is on the official homepage and pricing page; OPTA&rsquo;s detail comes
          from the vendor&rsquo;s directory listings, not from Wellows&rsquo; own
          site, so treat its exact scope as vendor-described until the official
          pages name it.
        </p>
        <p>
          Around the agents sits the rest of the product: Quick Wins ranked by
          what they would move, Content Opportunities for pages you have not
          written yet (each with a suggested title and the buyer intent behind
          it), content optimisation checked against the page you already have,
          outreach to the third-party pages the models already trust, and
          sourced sentiment — how you are described, traced back to the page the
          model read. Integrations are Google Search Console and a WordPress
          plugin, on every plan rather than sold as an add-on.
        </p>

        <h2>How citation tracking works</h2>
        <p>
          The tracking is daily, and the daily part matters more than the
          dashboard. Every shift — earned, lost, held, or reworded — surfaces
          the next day, down to the URL, and every run is kept, so a change in
          the score has a date and a cause attached. Competitive rank movement
          is tracked against the brands the engines keep naming next to you,
          and you can pick two dates and see the exact lift, placed next to a
          named rival.
        </p>
        <p>
          The free entry point is the AI Visibility Report: about four minutes,
          no card, no account, one audit per brand and country every 30 days,
          across ChatGPT, Google AI Overviews, Gemini, and Google AI Mode. It
          shows what the engines say about your brand, the pages they read,
          where your own site disagrees, and the fix to send first — and the
          report can be shared or white-labelled with an agency&rsquo;s name.
          Wellows lists 14 free tools around it. The free report is the honest
          way to judge the product: it shows the gap before any subscription.
        </p>

        <h2>What it costs</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Price / month</th><th>AI answers / month</th><th>Prompts on all 5 engines, daily</th></tr>
          </thead>
          <tbody>
            <tr><td>Basic</td><td>$29</td><td>1,800</td><td>12</td></tr>
            <tr><td>Standard (most popular)</td><td>$97</td><td>6,500</td><td>43</td></tr>
            <tr><td>Growth</td><td>$249</td><td>18,000</td><td>120</td></tr>
            <tr><td>Scale</td><td>$497</td><td>36,000</td><td>240</td></tr>
          </tbody>
        </table>
        <p>
          The meter is one balance of AI answers: one prompt, asked on one
          engine, once, costs one. Ask 40 prompts on five engines every day for
          a month and you spend 6,000. The balance is the only difference
          between the four plans — every plan ships the whole product, including
          all five engines, unlimited prompts, projects, and seats, citation
          tracking, KIVA, Quick Wins, Content Opportunities, outreach, and
          white-label dashboards. A custom plan exists past twelve clients at
          working depth. There is a 7-day free trial on every plan, and the
          Black Friday code CITED30 takes 30% off the first three months until
          9 December 2026, 11:59 PM PT. Prices read from the official pricing
          page on 3 December 2026; the Black Friday prices on the page are
          $20.30 / $67.90 / $174.30 / $347.90 for the first three months.
        </p>

        <h2>How it compares</h2>
        <p>
          The comparison that matters is the one Wellows itself publishes on
          its pricing page. Almost every competitor plan in its set ships one to
          four engines; the exceptions are Peec&rsquo;s three agency tiers at five,
          and one $250 agency plan — Writesonic Agency Starter — that lists nine
          engines without publishing a prompt limit, so it cannot be sized on
          the same basis. On that basis the next cheapest plan that runs five
          engines is $245 (Peec Essential, agency), against Wellows Basic at
          $29 for 12 prompts a day on all five. Above Scale, Peec Scale watches
          433 prompts a day for $795, which is more than Wellows&rsquo; largest
          published plan holds — at that size the conversation is a custom one.
          Those figures are Wellows&rsquo; own pricing-page comparison, not an
          independent price check; the structure of the comparison is the useful
          part, the competitor numbers should be re-checked before quoting.
        </p>
        <p>
          The structural difference is the meter. Elsewhere the limit is a
          prompt cap fixed to the tier and divided per project; here it is a
          single balance shared across the whole roster, so a launch month can
          spend hard and a quiet retainer can idle without changing the plan.
          The trade is that heavy months end early: when the balance runs out,
          collection pauses — nothing further is charged, no project is closed,
          nothing collected goes away — and it resumes on the billing date.
          Unused answers do not roll over. Projects never cost extra; opening
          one costs nothing until you ask its questions.
        </p>

        <h2>Limits to know before paying</h2>
        <ul>
          <li><strong>No citation is guaranteed.</strong> Wellows finds the gap, ranks the fix, and drafts the content; whether an engine cites the page depends on the engine re-reading and choosing it. The vendor says lift shows up in weeks — that is a vendor claim, not a measured result.</li>
          <li><strong>The balance can end early.</strong> A heavy month spends the answers before the month ends, and collection pauses until the billing date. Unused answers do not roll over, so a quiet month does not bank credit for the next one.</li>
          <li><strong>OPTA is vendor-described, not homepage-confirmed.</strong> KIVA is named on the official homepage and pricing page; OPTA&rsquo;s role comes from the vendor&rsquo;s directory listings. Confirm what OPTA covers in the product before relying on it.</li>
          <li><strong>The "3,000+" figure is a vendor claim.</strong> Directory listings say Wellows helps over 3,000 teams or businesses; the number is the vendor&rsquo;s, not independently verified here.</li>
          <li><strong>The competitor comparison is the vendor&rsquo;s own.</strong> The $245 Peec and $250 Writesonic figures come from Wellows&rsquo; pricing page, not from a re-check of those vendors&rsquo; price pages for this guide.</li>
          <li><strong>One directory listing still shows a stale price.</strong> SourceForge lists a $39.99 starting price; the official pricing page read on 3 December 2026 says $29. Use the official page.</li>
        </ul>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Brands already visible in AI answers — or absent from them.</strong> If the free report shows competitors cited where you are not, the gap is concrete and the fix list is ranked.</li>
          <li><strong>Agencies selling AI search work.</strong> White-label dashboards per client and country, per-project reporting, unlimited pitches with a 30-day plan, and unmetered seats are built for a roster, not a single site.</li>
          <li><strong>Teams that already watch Search Console.</strong> KIVA drafts against your own GSC data, so the content plan starts from queries you already rank — or nearly rank — for.</li>
          <li><strong>Not for:</strong> anyone expecting a guarantee of being cited — the product moves the odds, it does not promise the outcome; and anyone whose buying questions have no AI-answer surface yet, where there is nothing to track.</li>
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
          <li>Wellows homepage, wellows.com (read 3 December 2026): "AI Visibility Platform for Brands and Agencies"; "If AI isn&rsquo;t citing you, it&rsquo;s citing your competitors"; tracked daily across ChatGPT, Gemini, Perplexity, AI Overviews, and AI Mode; "Citations are the cause. Your Citation Score is the effect"; See, Craft, Proof, Sell; C.I.T.A.T.I.O.N. eight steps, including "KIVA, our built-in writing assistant, drafts the page against your own Search Console data"; free AI Visibility Report, about four minutes, no card and no account; 14 free tools; Black Friday 30% off first 3 months, code CITED30, ends 9 December 2026, 11:59 PM PT; 7-day free trial.</li>
          <li>Wellows pricing, wellows.com/pricing (read 3 December 2026): Basic $29 / 1,800 answers, Standard $97 / 6,500, Growth $249 / 18,000, Scale $497 / 36,000; 1 prompt · 1 engine · 1 day = 1 answer; unlimited prompts, projects, and seats on every plan; all five engines on every plan; "Every plan ships the whole product"; Google Search Console integration and WordPress plugin on every plan; balance runs out — collection pauses, history stays, resumes on billing date, unused answers do not roll over; comparison figures — next cheapest five-engine plan $245 (Peec Essential, agency), Writesonic Agency Starter $250 lists nine engines with no published prompt limit, Peec Scale 433 prompts a day for $795.</li>
          <li>Product Hunt launch, 2 December 2026: the 3 December 2026 keyword roundup records Wellows 2.0 launching on Product Hunt that day as the day&rsquo;s #1 (about 217 votes); the weekly tracker at hunted.space shows about 220 upvotes and 33 comments. The #1 daily rank comes from the roundup and was not directly re-checked here.</li>
          <li>Vendor directory listings for KIVA and OPTA (SourceForge and Slashdot GEO tool listings, read 3 December 2026): KIVA analyzes live search data for content plans aligned with user intent and SERP behavior; OPTA continuously scans for on-page issues that may affect visibility or user experience; "over 3,000 teams/businesses" claim. These listings read as vendor-supplied copy; SourceForge also shows a stale $39.99 starting price against the official $29.</li>
        </ul>
        <p><em>Data checked: 2026-12-03. Vendor numbers (3,000+ teams, lift in weeks, competitor comparison figures) are the maker&rsquo;s claims — re-check the official pricing page before relying on them.</em></p>

        <h2>Related tools</h2>
        <p>
          If the question is whether AI assistants recommend your products, read
          the{' '}
          <Link href="/aeosome">AEOsome guide</Link> — it monitors whether
          ChatGPT and Google AI Mode recommend each product, with an AppSumo
          lifetime deal. If the question is what AI agents actually get from
          your pages, read the{' '}
          <Link href="/returnmd">returnmd guide</Link> — a free MIT middleware
          that serves markdown to AI agents and shows who visited. And if you
          want a quick score for whether your site is ready for agents at all,
          read the{' '}
          <Link href="/bifura">Bifura guide</Link> — a free Agent readiness
          score in under a minute and a $14 full report.
        </p>
      </div>
    </div>
  );
}
