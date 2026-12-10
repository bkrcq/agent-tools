import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Lenz: Check AI Drafts in ChatGPT & Claude',
  description:
    'Lenz checks the figures, dates and citations in your AI draft against primary sources, inside ChatGPT and Claude. Free for 60 checks a month.',
  alternates: { canonical: '/lenz/' },
};

const faqs = [
  {
    q: 'What is Lenz?',
    a: 'Lenz is an independent fact-checking layer for AI-generated text. It lives inside ChatGPT (as an official app) and Claude (as a connector): when a draft is ready, you ask it to check the draft and it verifies the figures, dates and citations against primary and authoritative sources — or against your own reference documents — and shows the evidence behind every flag. It suggests edits; it does not make them. The December 2026 launch is the ChatGPT and Claude app; Lenz previously launched on Product Hunt in April and August 2026 as a fact-checking API for AI workflows.',
  },
  {
    q: 'How is Lenz different from asking ChatGPT or Claude to check its own work?',
    a: 'That is the whole point of the product. A model checking its own draft is grading its own homework — it has the same blind spots and the same confidence in the same wrong answer. Lenz is a separate check: it runs a multi-model panel across different vendors, grounds every verdict in external sources, and is unaffiliated with any model vendor. Its own study of five frontier models on the same 1,000 fact-checks found the models disagreed on 63% of the claims — and reported 9 or 10 out of 10 confidence 76% of the time. Those are Lenz’s own numbers, not an independent replication, but they are the reason the product exists.',
  },
  {
    q: 'What does a fast check do, and what does a deep check do?',
    a: 'Two speeds, same pipeline idea. The fast check returns a three-model verdict in about 5 to 10 seconds — the default when you ask Lenz to look at a claim. The deep check runs the full pipeline: eight models across five stages (Framing, Research, Debate, Panel Review, Conclusion), taking about 90 seconds, and returns a sourced verdict — True, Mostly True, Mixed, Mostly False, or False — with an executive summary, the top sources, and the reasoning trace behind the result. Every deep verdict includes the framing, sources, citations, debate, panel reasoning and conclusion, so you can verify the verification itself.',
  },
  {
    q: 'What exactly does Lenz check?',
    a: 'Three things. Facts and figures: dates, numbers, rankings, thresholds and factual claims, each checked against primary and authoritative sources — plus the draft checked against itself, so a table total that does not add up, a chart that says something different from the text, or a summary that contradicts the body gets flagged without any outside source. Citations and references: whether a cited URL, DOI, statute or EU act exists, and whether its text — or a cited figure, chart or exhibit in an uploaded Word or PDF file — actually supports the sentence attached to it. Your reference documents: through the API, a draft can be checked against your own brief, dataset or source pack alongside public sources. Opinions and recommendations are left alone.',
  },
  {
    q: 'How much does Lenz cost?',
    a: 'The ChatGPT and Claude app is free for 60 checks a month, plus 120 checks to start, with no card and no API key. Plus is $19 a month on lenz.io. Product Hunt accounts get their first month of Plus free — 200 checks a month instead of the Free plan’s 60 — with no card taken and the account moving back to the Free plan on its own afterwards; the offer runs until 31 December 2026. The API product has separate pricing that is not covered here — check lenz.io before budgeting for it.',
  },
  {
    q: 'How do I add Lenz to ChatGPT or Claude?',
    a: 'Connect Lenz to ChatGPT as a plugin or to Claude as a Connector with one sign-in and no API key, then say “check this with Lenz” in the same chat — or “double-check that last number you gave me” to check the answer your assistant just gave you. There is no command to learn; saying “with Lenz” makes sure the assistant uses it. Outside the chat apps, the Workbench takes a Word document or a Google Doc link on desktop, the Google Docs add-on checks inside the Doc, a Chrome extension checks the page you have open, and you can email a .docx or .pdf to review@lenz.io and get the report back by email.',
  },
  {
    q: 'What did Lenz’s 1,000-claim study actually find?',
    a: 'Lenz gave the same 1,000 real-world claims to five frontier models under the same forced-choice setup. On 63% of the complete claims, at least one model disagreed with the others or no majority formed; on 23%, the disagreement was substantive — verdicts at least two categories apart. And 76% of the time, those same models reported 9 or 10 out of 10 confidence across all answers. The study is Lenz’s own, published on its Product Hunt launch thread, and it has not been independently replicated — treat it as the vendor’s case for why a second check exists, not as a settled measurement of model reliability.',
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
  headline: 'Lenz: Check AI Drafts in ChatGPT & Claude',
  description:
    'What Lenz does, how its fast and deep checks work, what it verifies (facts, citations, your own documents), what its 1,000-claim study found, and what the free and Plus plans cost — with the vendor claims marked as such.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-10',
  dateModified: '2026-12-10',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Lenz · 9 Dec 2026</p>
      <h1>Lenz: A Second Pair of Eyes for Your ChatGPT &amp; Claude Work</h1>
      <p className="lead">
        Drafting with AI is fast now. Checking the draft is still manual — and
        the model that wrote it is the worst checker you could pick, because
        it shares the same blind spots and the same confidence in the same
        wrong answer. Lenz is a separate check that lives inside the chat you
        are already writing in: ask it to double-check a draft and it verifies
        the figures, dates and citations against independent sources, opens
        the sources you cite to confirm they say what you claim, and points
        you to what needs a second look, with the evidence. It launched on
        Product Hunt on 9 December 2026 and took #3 Product of the Day, with
        201 votes and 55 comments — the most commented launch of the day.
      </p>

      <div className="prose">
        <h2>What Lenz does</h2>
        <p>
          The use case is narrow on purpose. Lenz does not rewrite, polish or
          improve your draft. It checks it. You finish a client deliverable,
          a research report or an article in ChatGPT or Claude, and before
          you share it you say “check this final draft with Lenz.” It picks
          out every fact, figure and citation, checks each one on its own,
          and comes back in about fifteen seconds per statement with a flag
          on each one: what holds up, what does not, and the sources behind
          the call. It suggests edits; it does not make them. You decide.
        </p>
        <p>
          The check has three parts. Facts and figures — dates, numbers,
          rankings, thresholds and factual claims — are verified against
          primary and authoritative sources. Citations are read, not just
          clicked: Lenz opens the source you cite and tells you when it says
          something else, or when the reference does not exist at all. And
          the draft is checked against itself: table arithmetic, charts and
          figures that contradict the text, statements that contradict each
          other. Some errors need no outside source — a total that does not
          add up is wrong on its own. Opinions and recommendations are left
          alone; Lenz only touches claims that can be verified.
        </p>
        <p>
          The same check also runs against your own material. Through the
          API, a draft can be checked against your brief, dataset or source
          pack alongside public sources, and in uploaded Word or PDF files
          Lenz matches figure, chart and exhibit references to the exhibit
          in the document. That is the part that matters for teams: the
          “source of truth” is not always the public web.
        </p>

        <h2>How a check works</h2>
        <p>
          Every factual statement gets the same progressive check, and you do
          not pick a depth — the pipeline escalates on its own. A
          multi-model panel across different AI vendors evaluates each
          statement in parallel and returns a verdict, a confidence level, a
          short rationale and the sources examined. The claims the panel
          cannot settle go on to a primary-source investigation in the same
          pass.
        </p>
        <table>
          <thead>
            <tr><th>Check</th><th>What runs</th><th>What you get back</th></tr>
          </thead>
          <tbody>
            <tr><td>Fast check</td><td>Three-model verdict</td><td>About 5–10 seconds; the default when you ask Lenz to look at a claim</td></tr>
            <tr><td>Deep check</td><td>Eight models across five stages — Framing, Research, Debate, Panel Review, Conclusion</td><td>About 90 seconds; a sourced verdict (True, Mostly True, Mixed, Mostly False, False) with an executive summary, top sources and the full reasoning trace</td></tr>
          </tbody>
        </table>
        <p>
          The trace is the trust model, and Lenz says so itself. Every deep
          verdict includes the framing, the sources, the citations, the
          debate, the panel reasoning and the conclusion — so you can verify
          the verification. That matters because a fact-checker you cannot
          audit is just another confident model. The fast check is the one
          you will use most days; the deep check is the one you run before
          something goes to a client.
        </p>

        <h2>The study behind it: models disagree, confidently</h2>
        <p>
          Lenz’s launch came with its own research, and it is worth reading
          as the product’s argument for existing. The team gave five frontier
          models the same 1,000 real-world claims under the same forced-choice
          setup. On 63% of the complete claims, at least one model disagreed
          with the others or no majority formed. On 23%, the disagreement was
          substantive — verdicts at least two categories apart. And 76% of
          the time, those same models reported 9 or 10 out of 10 confidence
          across all answers.
        </p>
        <p>
          Two caveats before you quote those numbers. They are Lenz’s own
          study, published on its Product Hunt launch thread, and they have
          not been independently replicated. And “disagreement” is not the
          same as “error” — two models can disagree because the claim is
          genuinely ambiguous, not because one of them is wrong. What the
          numbers do establish is narrower and still useful: high confidence
          from a single model is not evidence, and if five models cannot agree
          on a claim, neither should you ship it unchecked.
        </p>

        <h2>What it costs</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Checks</th><th>Price</th></tr>
          </thead>
          <tbody>
            <tr><td>Free</td><td>60 checks a month, plus 120 to start</td><td>$0 — no card, no API key</td></tr>
            <tr><td>Plus</td><td>200 checks a month</td><td>$19 a month</td></tr>
          </tbody>
        </table>
        <p>
          Product Hunt accounts get their first month of Plus free — 200
          checks a month instead of the Free plan’s 60 — with no card taken
          and the account moving back to the Free plan on its own afterwards.
          The offer runs until 31 December 2026. One thing to keep straight:
          that is the price of the ChatGPT and Claude app. The API product
          has separate pricing, and third-party directories list different
          numbers for it, so check lenz.io before budgeting an API
          integration — the $19 figure here is the app, not the API.
        </p>

        <h2>How to add it</h2>
        <ol>
          <li>
            <strong>In ChatGPT or Claude (easiest).</strong> Connect Lenz as
            an official ChatGPT app or a Claude Connector with one sign-in
            and no API key. Then say “check this with Lenz” in the same chat,
            or “double-check that last number you gave me” to check the
            answer your assistant just gave you. No commands to learn —
            saying “with Lenz” makes sure the assistant uses it.
          </li>
          <li>
            <strong>In documents.</strong> In the Workbench on a desktop,
            upload a Word document or paste a Google Doc link, and download
            the file with Lenz’s comments and suggested edits. In Google Docs,
            the Lenz Fact-Checking add-on checks the draft inside the Doc.
          </li>
          <li>
            <strong>By email or in Chrome.</strong> Email a .docx or .pdf
            (or share a Google Doc) to review@lenz.io and the report comes
            back by email. In Chrome, Lenz for Chrome checks the page you
            have open from the side panel.
          </li>
        </ol>
        <p>
          The check itself is the same whichever way in you take: a flag on
          each statement, the citation read rather than just clicked, and the
          evidence and reasoning attached so you fix the problem instead of
          hunting for it. Expand any finding to see the sources Lenz read,
          or open the full report for the complete evidence trail.
        </p>

        <h2>Lenz vs asking the same model, vs a human proofread</h2>
        <table>
          <thead>
            <tr><th></th><th>Lenz</th><th>Ask the same model</th><th>Human proofread</th></tr>
          </thead>
          <tbody>
            <tr><td>Independence</td><td>Separate multi-model panel, unaffiliated with any vendor</td><td>Same model grading its own work</td><td>Fully independent, but slow and expensive</td></tr>
            <tr><td>Speed</td><td>About 15 seconds per statement; deep check about 90 seconds</td><td>Instant, and as confident as it is wrong</td><td>Hours to days</td></tr>
            <tr><td>Evidence</td><td>Sources, citations and reasoning trace on every flag</td><td>Usually none — a bare “looks right”</td><td>Depends on the person</td></tr>
            <tr><td>What it misses</td><td>Claims no source can settle; ambiguous wording</td><td>Its own blind spots, by construction</td><td>Nothing structural — but it does not scale</td></tr>
            <tr><td>Cost</td><td>Free for 60 checks a month; Plus $19</td><td>$0, and worth about that for verification</td><td>The most expensive option by far</td></tr>
          </tbody>
        </table>
        <p>
          The honest framing is that Lenz sits between the two: cheaper and
          faster than a human, and — unlike asking the model again —
          independent of the thing being checked. It does not replace a human
          sign-off on anything that matters; it replaces the part of the
          proofread that is mechanical — opening every cited source and
          re-adding every table — which is exactly the part humans skip.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>You publish AI-drafted work under your name</strong> — client deliverables, research reports, articles, newsletters. If a wrong number in your draft becomes your wrong number in public, the fifteen-second check is the cheapest insurance on the page.</li>
          <li><strong>Your drafts are citation-heavy</strong> — legal, academic or policy writing where a cited source that does not say what you claim is worse than no citation at all. Lenz reads the source; most checkers only confirm the link loads.</li>
          <li><strong>You run an AI content pipeline</strong> — the API checks facts, figures and citations before customer delivery, with every source, argument and step visible in the returned verdict.</li>
          <li><strong>Not for:</strong> anyone who only needs a grammar or style pass (Lenz leaves opinions and recommendations alone); anyone whose drafts have no verifiable claims in them; or anyone who wants the checker to rewrite the draft — it suggests edits and stops there, by design.</li>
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
          <li>Product Hunt, “Lenz — The second pair of eyes for your ChatGPT &amp; Claude work” (launched 9 December 2026, read 10 December 2026): #3 Product of the Day; 201 votes and 55 comments, the most commented launch of the day; “verifies factual statements against primary and authoritative sources or your own reference documents, and checks that the references you cite exist and support what’s written.” Lenz’s earlier launches on the same product page — 3 April 2026 (fact-check any statement with source-backed, multi-model AI) and 27 August 2026 (independent, multi-model fact-checking API) — were the API product, not the chat app.</li>
          <li>lenz.io (read 10 December 2026): “The second pair of eyes for your ChatGPT &amp; Claude work”; free 60 checks a month, plus 120 to start, no card, no API key; Plus $19 a month; Product Hunt offer — first month of Plus free (200 checks a month), no card, account moves to the Free plan on its own, open until 31 December 2026; “#1 on Hacker News” and “#3 Product of the Day on Product Hunt” recognition; coverage by Decrypt, The New Stack and Capital; how-it-works — extract statements and citations, resolve and read cited sources, check figures and logic against the draft itself, panel first with escalation to primary sources, minimal verified edits; Workbench (Word/Google Docs), Google Docs add-on, Chrome extension, review@lenz.io email flow.</li>
          <li>Claude directory, “Lenz” (claude.ai directory listing, read 10 December 2026): fast fact-check (assess_claim), a three-model verdict in about 5–10 seconds; deep fact-check (verify_claim), eight models across five stages (Framing, Research, Debate, Panel Review, Conclusion), about 90 seconds, verdicts True, Mostly True, Mixed, Mostly False or False, with executive summary, top sources and reasoning trace; “Lenz is unaffiliated with any model vendor. It is an outside check on AI output, not a model grading its own work.”</li>
          <li>Product Hunt launch thread, “We gave 5 frontier LLMs the same 1,000 fact-checks. They disagreed on 63%.” (read 10 December 2026): 63% of complete claims drew disagreement or no majority; 23% substantive disagreement at least two categories apart; 76% of the time the models reported 9 or 10 out of 10 confidence. Lenz’s own study, not independently replicated.</li>
          <li>Daily keyword-mining report, 10 December 2026: Lenz Top1 — Product Hunt 9 December #3, 201 votes / 55 comments, the day’s most commented launch; competition low (estimate — no direct SERP re-check was done in this run, Google direct reads are blocked by the /sorry wall); no pricing page read in that round, pricing here is from lenz.io directly.</li>
          <li>Unconfirmed and deliberately not asserted here: API pricing (third-party directories list $7.99 a month Plus and $99 a month Pro for the API, which conflicts with the $19 app Plus on lenz.io — the two products are priced separately and only the app price is asserted); the maker and team behind Lenz (not verified in this run); the exact Hacker News post behind the “#1 on Hacker News” line (lenz.io’s own recognition line, not independently traced); how the 200-checks-a-month Plus quota counts deep checks versus fast checks (not stated on the pages read).</li>
        </ul>
        <p><em>Data checked: 2026-12-10. Pricing and quotas change — re-check lenz.io before signing up.</em></p>

        <h2>Related tools</h2>
        <p>
          If the thing you want checked is a decision rather than a draft —
          a thousand yes/no, choice or rubric questions in one pass — read
          the{' '}
          <Link href="/gemini-decisions-api">Gemini Decisions API guide</Link>{' '}
          first: $0.10 per million input tokens, with the shared input billed
          once. And if the risk is not a wrong number but an agent about to
          act on one — moving money, changing settings, exporting data —
          read the{' '}
          <Link href="/graypass">GrayPass guide</Link> — a Brainprint check
          before sensitive actions, returning allow, verify again, hold or
          deny.
        </p>
      </div>
    </div>
  );
}
