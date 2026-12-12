import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';

export const metadata: Metadata = {
  title: 'GPT-6.3 Astra Pricing Calculator & Guide',
  description:
    'GPT-6.3 Astra costs $8/$40 per 1M tokens, $16/$60 over 272K input. Calculate your bill, compare GPT-6.2, and see persistent mode and audio/video changes.',
  alternates: { canonical: '/gpt-6-3-astra/' },
};

const faqs = [
  {
    q: 'What is GPT-6.3 Astra and when did it launch?',
    a: 'GPT-6.3 Astra is OpenAI’s flagship model, released on 11 December 2026 in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users, and in the API as gpt-6.3-astra. The announcement does not mention Free or Go plans. It keeps GPT-6.2 Astra’s API price and 1,050,000-token context window, and adds two things the Astra line did not have before: native audio and video perception, and a persistent mode that can work on one request for hours, sometimes more than a day.',
  },
  {
    q: 'How much does GPT-6.3 Astra cost in the API?',
    a: 'Standard pricing is unchanged from GPT-6.2 Astra: $8 per million input tokens, $0.40 per million cached input tokens, and $40 per million output tokens, for requests with up to 272,000 input tokens. Above 272,000 input tokens the whole request — not just the excess — is billed at long-context rates: $16 input, $0.80 cached input and $60 output per million. Batch is half price ($4/$0.20/$20 at short context) and Fast mode is double ($16/$0.80/$80). Cache writes cost $10 per million tokens for 30-minute retention at short context, or $20 for 12 hours. Use the calculator on this page to run your own token counts through those rates.',
  },
  {
    q: 'What is the 272K pricing cliff?',
    a: 'It is the boundary where a request stops being billed at the headline rate. At 272,000 input tokens or fewer you pay $8/$40 per million; at 272,001 the entire request reprices to $16 input and $60 output per million. A request with 300,000 fresh input tokens and 10,000 output tokens costs $5.40 at long-context rates, versus $2.80 if the headline rate had applied to the same tokens. Long agent sessions, whole-codebase loads and dense video input are exactly the workloads most likely to cross the line, so budget with the long-context rate if your prompts routinely pass about a quarter of the context window.',
  },
  {
    q: 'What is persistent mode?',
    a: 'Persistent mode, in Codex and the Responses API, lets GPT-6.3 Astra spend far longer on a single request than even maximum reasoning effort allows: OpenAI says it can work independently for hours, sometimes more than a day, revisiting its assumptions and using each attempt to improve the next. That turns cost control from a per-request question into a per-task budget question — before pointing it at real work, set a maximum spend per task and checkpoints where a human or a cheaper model reviews progress, because a task that runs for a day also bills for a day.',
  },
  {
    q: 'What changed versus GPT-6.2 Astra?',
    a: 'Price and context did not: $8/$0.40/$40 per million tokens and a 1.05M-token window with up to 128,000 output tokens, the same as GPT-6.2 Astra. What is new is native audio and video input (the first Astra model to perceive sound and motion directly instead of through transcripts or still frames), persistent mode, and three times the included Astra usage for ChatGPT Plus, Pro and Business users compared with GPT-6.2. One migration trap: GPT-6.3 Astra does not support Pro reasoning mode or Ultrafast mode, so settings that worked on GPT-6.2 need changing before you switch traffic.',
  },
  {
    q: 'How good is GPT-6.3 Astra?',
    a: 'Launch-day numbers are mostly vendor-reported and should be read that way. OpenAI reported a Terminal-Bench 4.1 score of 67.3% at $4.40 per task in its own evaluation. Third-party trackers put it near the top but not clearly first: Artificial Analysis coverage at launch scored it about 64 on its Intelligence Index, just behind Claude Fable 5.2 at roughly 64.6–64.8. Treat both as launch-week figures, not settled rankings — independent replication takes longer than a release cycle.',
  },
  {
    q: 'Should you switch from GPT-6.2 Astra?',
    a: 'If you are already on GPT-6.2 Astra, the switch is close to free on price: same rates, same context, more included usage on subscription plans, plus audio/video input and persistent mode if you want them. The costs are in the settings: remove Pro mode and Ultrafast from your configuration, re-check any prompt that sits near the 272,000-token boundary, and put a budget cap on persistent-mode tasks before the first overnight run. If none of the new inputs matter to your workload, there is no pricing reason to move on day one — and no pricing penalty for waiting.',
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
  headline: 'GPT-6.3 Astra Pricing Calculator & Guide',
  description:
    'What GPT-6.3 Astra costs ($8/$40 per million tokens, $16/$60 over 272K input), a calculator for your own token counts, how persistent mode and native audio/video change the bill, and what to change when migrating from GPT-6.2 Astra.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-12',
  dateModified: '2026-12-12',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">GPT-6.3 Astra · 11 Dec 2026</p>
      <h1>GPT-6.3 Astra: Pricing Calculator, Persistent Mode, and What Changed</h1>
      <p className="lead">
        OpenAI released GPT-6.3 Astra on 11 December 2026, three weeks after
        GPT-6.2 Astra, at exactly the same API price: $8 per million input
        tokens, $0.40 cached, $40 output. The interesting part is not the
        headline rate — it is what the new capabilities do to your bill. This
        is the first Astra model that perceives audio and video directly, and
        its persistent mode can work on one request for hours, sometimes more
        than a day. Both push real workloads toward the 272,000-token
        boundary where the whole request reprices to $16/$60. This page gives
        you the full rate card, a calculator, and the migration traps.
      </p>

      <div className="prose">
        <h2>GPT-6.3 Astra pricing calculator</h2>
        <p>
          Enter your token counts. The calculator applies the 272,000-token
          cliff automatically: cross it and every token in the request —
          input, cached input and output — moves to the long-context rate.
          Batch halves the rate, Fast mode doubles it.
        </p>
        <Calculator />

        <h2>The full rate card</h2>
        <table>
          <thead>
            <tr><th>Tier (per 1M tokens)</th><th>Input</th><th>Cached input</th><th>Output</th></tr>
          </thead>
          <tbody>
            <tr><td>Standard, up to 272K input</td><td>$8.00</td><td>$0.40</td><td>$40.00</td></tr>
            <tr><td>Standard, over 272K input</td><td>$16.00</td><td>$0.80</td><td>$60.00</td></tr>
            <tr><td>Batch, up to 272K input</td><td>$4.00</td><td>$0.20</td><td>$20.00</td></tr>
            <tr><td>Fast mode, up to 272K input</td><td>$16.00</td><td>$0.80</td><td>$80.00</td></tr>
          </tbody>
        </table>
        <p>
          Cache writes are separate: $10 per million tokens for 30-minute
          retention at short context, $20 for 12-hour retention, doubling
          above the 272K boundary. Context is 1,050,000 tokens with up to
          128,000 output tokens. Worked example: a coding-agent request with
          100,000 input tokens (half cached) and 10,000 output tokens costs
          $0.82 at standard rates — $0.40 fresh input, $0.02 cached, $0.40
          output. The same shape at 300,000 input tokens costs $2.52 before
          output, because the long-context rate applies to the whole request,
          not just the 28,000 tokens past the line.
        </p>

        <h2>Persistent mode: a day-long request needs a budget</h2>
        <p>
          Persistent mode, available in Codex and the Responses API, removes
          the usual turn cap: instead of answering and stopping, the model
          keeps working on one goal — running tools, checking failures,
          questioning its own assumptions — for hours, sometimes more than a
          day. OpenAI positions it for the hardest problems: stubborn bugs,
          long research, tasks where the tenth attempt is smarter than the
          first.
        </p>
        <p>
          The pricing consequence is the part to plan for. A persistent task
          is not one request with a known token count; it is an open-ended
          loop whose cost depends on how long it runs and how much context it
          accumulates — and accumulated context is what pushes requests over
          272,000 input tokens into long-context rates. Decide three numbers
          before the first run: a hard maximum spend per task, a checkpoint
          interval where progress gets reviewed, and what happens when it is
          still looping at 3 a.m. The capability is genuinely new; so is the
          failure mode of an unattended agent spending at flagship rates.
        </p>

        <h2>Native audio and video</h2>
        <p>
          For the first time in the Astra line, the model perceives sound and
          motion directly: audio arrives as tokens, so tone, background sound
          and timing survive in a way a transcript drops, and video is
          understood as action over time rather than a strip of still frames.
          Audio and video understanding is available through the Responses API
          and Agents API. The practical use cases are bug reports recorded as
          screencasts, meeting and call analysis without a separate
          transcription step, and agents that watch what a user actually did
          instead of reading a description of it. Dense video is also the
          fastest way to cross the 272K boundary, so check token counts on
          long clips before assuming the headline rate.
        </p>

        <h2>GPT-6.3 Astra vs GPT-6.2 Astra</h2>
        <table>
          <thead>
            <tr><th></th><th>GPT-6.3 Astra</th><th>GPT-6.2 Astra</th></tr>
          </thead>
          <tbody>
            <tr><td>Released</td><td>11 December 2026</td><td>17 November 2026</td></tr>
            <tr><td>API price (per 1M)</td><td>$8 input / $0.40 cached / $40 output</td><td>$8 / $0.40 / $40 — unchanged</td></tr>
            <tr><td>Over 272K input</td><td>$16 / $0.80 / $60, whole request</td><td>Same long-context rule</td></tr>
            <tr><td>Context / max output</td><td>1,050,000 / 128,000 tokens</td><td>1,050,000 / 128,000 tokens</td></tr>
            <tr><td>Audio &amp; video input</td><td>Native</td><td>Not in the Astra line</td></tr>
            <tr><td>Persistent mode</td><td>Yes — hours to more than a day</td><td>No</td></tr>
            <tr><td>Included usage (Plus/Pro/Business)</td><td>3× GPT-6.2 Astra</td><td>Baseline</td></tr>
            <tr><td>Pro mode / Ultrafast</td><td>Not supported — remove from config</td><td>Supported</td></tr>
            <tr><td>Batch / Fast</td><td>Batch half price, Fast double</td><td>Batch half, Fast double, Ultrafast triple</td></tr>
          </tbody>
        </table>
        <p>
          Availability: rolling out in ChatGPT and Codex for Plus, Pro,
          Business, Edu and Enterprise users from 11 December, and in the API
          as <code>gpt-6.3-astra</code>. The announcement does not mention
          Free or Go plans. On capability, read launch numbers as
          vendor-reported: OpenAI’s own Terminal-Bench 4.1 figure is 67.3% at
          $4.40 per task, while launch-day Artificial Analysis coverage put
          the model at about 64 on its Intelligence Index, just behind Claude
          Fable 5.2 — near the top, not clearly first, and not yet
          independently settled.
        </p>

        <h2>Who should switch, and what to change first</h2>
        <ul>
          <li><strong>You run long agent tasks</strong> — persistent mode is the reason to move, but set a per-task spend cap and review checkpoints before the first overnight run.</li>
          <li><strong>You feed the model recordings</strong> — native audio/video removes the transcription step and keeps tone and timing; watch token counts on long clips against the 272K cliff.</li>
          <li><strong>You are on GPT-6.2 Astra today</strong> — same price, same context, 3× included usage on Plus/Pro/Business. Remove Pro mode and Ultrafast from your configuration first; those settings fail on 6.3.</li>
          <li><strong>Not urgent:</strong> if your workload is text-only, short-context and already tuned, there is no pricing penalty for waiting — the rate card is identical, and launch-week benchmark claims will be clearer in a few weeks.</li>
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
          <li>OpenAI announcement, 11 December 2026, via Reuters, MacRumors and 9to5Mac (read 12 December 2026): GPT-6.3 Astra launched in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise; native audio and video perception for the first time in the Astra line; persistent mode in Codex and the Responses API working for hours, sometimes more than a day; API pricing unchanged from GPT-6.2 Astra at $8 input / $0.40 cached / $40 output per million tokens; 3× included usage for Plus, Pro and Business; Terminal-Bench 4.1 67.3% at $4.40 per task is OpenAI’s own reported figure.</li>
          <li>OpenAI model and pricing pages for gpt-6.3-astra, as read and cross-checked in launch-day coverage (LiteLLM, Dervity, RouterPlus, read 12 December 2026): 1,050,000-token context, 128,000 max output; above 272,000 input tokens the whole request bills at $16 / $0.80 / $60; Batch half price, Fast mode double; cache writes $10 per million (30-minute) and $20 (12-hour) at short context; Pro mode and Ultrafast not supported.</li>
          <li>Artificial Analysis launch-day coverage (read 12 December 2026): Intelligence Index about 64 for GPT-6.3 Astra, behind Claude Fable 5.2 at roughly 64.6–64.8 — a launch-week tracker figure, not a settled ranking.</li>
          <li>Daily keyword-mining report, 12 December 2026: GPT-6.3 Astra Top1 — released 11 December, HN 1086 points, competition medium (estimate; no direct SERP re-check was done in this run, Google direct reads are blocked by the /sorry wall).</li>
          <li>Unconfirmed and deliberately not asserted here: Free or Go plan availability (not mentioned in the announcement); exact audio token billing rates (single-source at launch); any benchmark ranking beyond the vendor-reported and tracker figures named above.</li>
        </ul>
        <p><em>Data checked: 2026-12-12. Pricing and limits change — re-check OpenAI’s pricing page before budgeting.</em></p>

        <h2>Related tools</h2>
        <p>
          Budgeting a whole agent loop rather than one request? Use the{' '}
          <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link>{' '}
          for multi-turn history compounding, or the{' '}
          <Link href="/ai-token-cost-calculator">AI token cost calculator</Link>{' '}
          for per-call, per-day and per-month totals at your own rates. New to
          token math? Start with the{' '}
          <Link href="/ai-token-usage-guide">AI token usage guide</Link>.
        </p>
      </div>
    </div>
  );
}
