import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';
export const metadata: Metadata = {
  title: 'Gemini Helium Pricing Calculator vs Hydrogen',
  description: 'Gemini Helium is $1.50/$7.50 per million tokens, same as Hydrogen. Calculate per-task cost if output tokens fall 0%, 20% or 40%.',
  alternates: { canonical: '/gemini-helium/' },
};
const faqs = [
  { q: "What is Gemini Helium and when did it launch?", a: "Google released Gemini Helium on 18 December 2026 as the successor to Gemini 4 Hydrogen, its fast, high-throughput tier aimed at everyday tasks, parallel sub-agents and coding loops. The API model ID is gemini-helium and the context window is 1M tokens. Google says it is rolling out across the Gemini API, Google AI Studio, Antigravity, the Gemini app, and AI Mode for AI Pro and Ultra subscribers. This page covers the API pricing; consumer app limits were not part of the pricing facts checked on 19 December 2026." },
  { q: "How much does Gemini Helium cost on the API?", a: "Standard rates per million tokens, checked 19 December 2026: $1.50 input, $0.075 cached input, $7.50 output, with thinking tokens included in the output rate. Batch and Flex tiers are $0.75 input / $3.75 output — exactly half. Priority is $2.70 input / $13.50 output, 1.8x standard. A free API tier also exists, which makes it cheap to measure your own token counts before committing. The headline fact: these standard rates are the same list prices as Gemini 4 Hydrogen, so Helium is not a price cut on paper." },
  { q: "If the price is the same as Hydrogen, where is the saving?", a: "Entirely in token volume, if Google's claim holds on your workload. Google says Helium matches Hydrogen's top intelligence at default thinking while producing over 40% fewer output tokens, and puts the resulting coding-cost reduction at 20-30% — both vendor claims, not independently verified here. The arithmetic: a task with 1M input and 200k output tokens costs $3.00 at list price. If output falls 20% to 160k, the same task is $2.70; at 40% fewer output tokens (120k) it is $2.40. Input cost does not move, so output-heavy tasks save the most and input-heavy tasks barely notice." },
  { q: "How should I verify the fewer-tokens claim before migrating?", a: "Run your own prompts on the free tier or a small paid batch and compare billed output tokens per completed task, not per response. Count retries and failed tool calls too: a model that writes 40% less but needs one extra agent loop can cost more overall. Compare at the same thinking setting you use in production, since the claim is stated at default thinking. The calculator on this page lets you plug in 0%, 20% and 40% output reductions so you can see the range before you measure." },
  { q: "What do Batch, Flex and Priority change?", a: "They change the rate, not the model. Batch and Flex at $0.75/$3.75 per million tokens halve the standard bill, which suits offline jobs that can wait — bulk classification, summarisation, eval runs. Priority at $2.70/$13.50 is 1.8x standard, for latency-sensitive production traffic that cannot queue. Cached input at $0.075 is one twentieth of fresh input, so agent loops resending a stable system prompt and tool list should structure prompts so the stable prefix actually caches. Cached-input rates for the Batch, Flex and Priority tiers were not in the facts checked for this page, so the calculator models caching at the standard tier only." },
  { q: "What is not confirmed yet?", a: "Maximum output length: a third-party figure of 66k circulated in launch coverage, but it was not confirmed against an official source for this page, so it is not asserted here. Regional-inference surcharges, free-tier rate limits, and independent benchmark reproductions of the intelligence and token-efficiency claims were likewise not verified on 19 December 2026. Treat the 40% fewer output tokens and 20-30% coding-cost figures as Google's claims until your own measurements or independent tests land." },
];
const faqJson = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const articleJson = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Gemini Helium Pricing Calculator vs Hydrogen', description: 'Gemini Helium costs $1.50/$7.50 per million tokens, the same list price as Gemini 4 Hydrogen. Per-task cost at 0%, 20% and 40% fewer output tokens, plus Batch, Flex, Priority and cache rates.', author: { '@type': 'Organization', name: 'Agent Tools' }, publisher: { '@type': 'Organization', name: 'Agent Tools' }, datePublished: '2026-12-19', dateModified: '2026-12-19' };
export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Gemini Helium · 18 Dec 2026</p>
      <h1>Gemini Helium Pricing Calculator: Same Price as Hydrogen</h1>
      <p className="lead">Google released <strong>Gemini Helium</strong> on 18 December 2026 to succeed Gemini 4 Hydrogen as its fast, high-throughput model — 1M-token context, API model ID <code>gemini-helium</code>, rolling out to the Gemini API, AI Studio, Antigravity, the Gemini app and AI Mode for AI Pro and Ultra. The catch for budget planning: the list price did not move. Helium is <strong>$1.50 input / $7.50 output per million tokens</strong>, exactly Hydrogen&rsquo;s standard rates. Google&rsquo;s pitch is that the same task now <em>uses</em> fewer tokens — over 40% fewer output tokens at matched intelligence, it claims — so the saving lives or dies on your measured output volume, not on the rate card.</p>
      <div className="prose">
        <h2>Per-task calculator: 0% vs 20% vs 40% fewer output tokens</h2>
        <p>Defaults mirror the worked example below: 1,000k input tokens and 200k baseline (Hydrogen) output tokens per task, no cache hits, 1,000 tasks a month. That is $3.00 per task at list price, $2.70 if output falls 20%, $2.40 at Google&rsquo;s claimed 40% — before any caching. Enter your own baseline output from Hydrogen billing logs; that number, not the headline claim, decides your bill.</p>
        <Calculator />
        <h2>The rate card</h2>
        <table><thead><tr><th>Item (per 1M tokens)</th><th>Gemini Helium</th><th>Gemini 4 Hydrogen</th></tr></thead><tbody>
          <tr><td>Input, standard</td><td>$1.50</td><td>$1.50</td></tr>
          <tr><td>Cached input</td><td>$0.075</td><td>Same standard rates</td></tr>
          <tr><td>Output, standard (thinking included)</td><td>$7.50</td><td>$7.50</td></tr>
          <tr><td>Batch / Flex input / output</td><td>$0.75 / $3.75</td><td>—</td></tr>
          <tr><td>Priority input / output</td><td>$2.70 / $13.50</td><td>—</td></tr>
          <tr><td>Free API tier</td><td>Yes</td><td>—</td></tr>
          <tr><td>Context window</td><td>1M tokens</td><td>—</td></tr>
          <tr><td>API model ID</td><td>gemini-helium</td><td>—</td></tr>
        </tbody></table>
        <p>Batch and Flex halve the standard rates; Priority is 1.8x. Cached input at $0.075 is a twentieth of fresh input — for an agent loop resending a long system prompt, tool schemas and history on every step, cache hit rate can matter as much as the model swap. Maximum output length is deliberately not listed: a 66k figure circulated in third-party launch coverage but was not confirmed against an official source when this page was checked.</p>
        <h2>Worked examples</h2>
        <table><thead><tr><th>Task shape (standard tier, no cache)</th><th>0% fewer output</th><th>20% fewer</th><th>40% fewer</th></tr></thead><tbody>
          <tr><td>1M input + 200k output</td><td>$3.00</td><td>$2.70</td><td>$2.40</td></tr>
          <tr><td>500k input + 100k output (coding task)</td><td>$1.50</td><td>$1.35</td><td>$1.20</td></tr>
          <tr><td>200k input + 200k output (output-heavy)</td><td>$1.80</td><td>$1.50</td><td>$1.20</td></tr>
          <tr><td>100M input + 20M output (a month)</td><td>$300.00</td><td>$270.00</td><td>$240.00</td></tr>
          <tr><td>Same month on Batch / Flex</td><td>$150.00</td><td>$135.00</td><td>$120.00</td></tr>
          <tr><td>Same month on Priority</td><td>$540.00</td><td>$486.00</td><td>$432.00</td></tr>
        </tbody></table>
        <p>Notice how the saving percentage depends on task shape. At 40% fewer output tokens, the output-heavy task saves 33%, the balanced coding task saves 20%, and an input-heavy retrieval task would save almost nothing — which is consistent with Google&rsquo;s claimed 20-30% coding-cost reduction being an average over its own workloads, not a promise for yours. Caching stacks on top: 100M input tokens with half served from cache cost $78.75 instead of $150, so that month at 40% fewer output tokens is $168.75 rather than $240.</p>
        <h2>Quality and efficiency claims, labelled</h2>
        <p>Google claims Helium matches Hydrogen&rsquo;s top intelligence at default thinking settings while generating over 40% fewer output tokens, with coding costs down 20-30% as a result. Those are vendor claims from the launch announcement; no independent reproduction was available when this page was checked on 19 December 2026, and this page does not assert benchmark scores. The verifiable facts today are the release date, the model ID, the 1M context, the rate card above, the free tier, and the rollout surfaces. The practical test is cheap: the free API tier lets you run your real prompts and compare billed output tokens per completed task — including retries — before migrating production traffic.</p>
        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}
        <h2>Sources</h2>
        <ul>
          <li>Google announcement, blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/ (published 18 December 2026, checked 19 December 2026): Helium as successor to Gemini 4 Hydrogen, matched-intelligence and over-40%-fewer-output-tokens claims, 20-30% coding-cost claim, rollout to Gemini API, AI Studio, Antigravity, Gemini app and AI Mode for AI Pro/Ultra.</li>
          <li>Gemini API pricing as checked 19 December 2026: standard $1.50 input / $0.075 cached input / $7.50 output per million tokens including thinking, Batch and Flex $0.75/$3.75, Priority $2.70/$13.50, free API tier, model ID gemini-helium, 1M context; standard rates unchanged from Hydrogen.</li>
          <li>Not confirmed and deliberately not asserted: maximum output length (66k third-party figure unverified), regional surcharges, free-tier limits, cached-input rates on Batch/Flex/Priority, and independent benchmark or token-efficiency reproductions.</li>
        </ul>
        <p><em>Data checked: 2026-12-19. Prices and rollout change — re-check Google&rsquo;s pricing before budgeting. A fuller multi-page guide lives at <a href="https://gemini-helium-online.vercel.app/">gemini-helium-online.vercel.app</a>.</em></p>
        <h2>Related tools</h2>
        <p>Pricing the whole agent loop rather than one model? Use the <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link>, read the <Link href="/gemini-4-hydrogen">Gemini 4 Hydrogen guide</Link> for the model Helium replaces, or compare the <Link href="/mistral-5-flash-nano">Mistral 5 Flash &amp; Nano calculator</Link> for the open-weight alternative at a fraction of the output price.</p>
      </div>
    </div>
  );
}
