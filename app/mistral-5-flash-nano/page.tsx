import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';
export const metadata: Metadata = {
  title: 'Mistral 5 Flash & Nano Pricing Calculator',
  description: 'Mistral 5 Flash is $0.21/$0.60 per million tokens, Nano exactly half at $0.105/$0.30. Calculate monthly cost with cache hits.',
  alternates: { canonical: '/mistral-5-flash-nano/' },
};
const faqs = [
  { q: "What are Mistral 5 Flash and Nano, and when did they launch?", a: "Mistral announced the Mistral 5 family preview on 17 December 2026 — 'very officially, the NemoChonks' — developed with NVIDIA and the Nemotron Coalition. Flash is a 422B-parameter Mixture-of-Experts model with 24B active per token, built for agentic and coding workloads. Nano is 95B total with 6.7B active (the blog rounds this to 7B), built for high-volume, latency- and cost-sensitive work, and Mistral says it runs on a single NVIDIA Hopper GPU. Both are Public Preview, version 5.0 in Mistral's docs, with a 1M-token context window and 256K max output. Preview means weights, behaviour and pricing can still change; Mistral gives no general-availability date, only 'more improvement coming soon'." },
  { q: "How much do Mistral 5 Flash and Nano cost on the API?", a: "Preview prices per million tokens, from Mistral's announcement (checked 18 December 2026): Flash $0.21 input, $0.025 cached input, $0.60 output. Nano is exactly half on every line: $0.105 input, $0.0125 cached input, $0.30 output. So 100M input tokens (uncached) plus 20M output costs $33.00 on Flash and $16.50 on Nano. With half the input served from cache, the same month is $23.75 on Flash and $11.88 on Nano. Because Nano is a clean half, there is no crossover point to hunt for — pick on capability, then halve or double." },
  { q: "Can I self-host Mistral 5 instead of paying per token?", a: "Yes — both are open-weight, with weights on Hugging Face, and also available via OpenRouter and the Mistral platform; paid Mistral Vibe users get them too. Nano's selling point is that 95B total / 6.7B active fits a single NVIDIA Hopper GPU, which makes a fixed-cost self-hosted deployment realistic for steady high-volume traffic. Flash at 422B total is a multi-GPU proposition. The licence is the Mistral Ecosystem Open-Weight 5 licence, a modified MIT: Mistral's summary is that use is free unless you are a model hoster or a big company making a lot of money from the models, in which case you negotiate separately. Read the licence text before building a hosting business on it." },
  { q: "How good are Mistral 5 Flash and Nano?", a: "The headline number is vendor-cited: Mistral quotes Flash at 40.4 on the Artificial Analysis Intelligence Index and says it matches the latest DeepSeek, GLM and Qwen models at a significantly smaller size. Mistral's internal evaluations — 200 held-out merged PRs from its own monorepo turned into verifiable coding tasks — put Flash at 77% solved versus 60% for Mistral Large 4, and Nano ahead of Large 4 while running over 15x faster. Those are Mistral-run evaluations on Mistral's own codebase, not independent reproductions, and this page labels them as such. The verifiable facts today are size, context, price and licence." },
  { q: "Flash or Nano — which should an agent workload use?", a: "Route by difficulty, not by habit. Nano at half price, single-GPU self-hostable, aimed at high-volume latency-sensitive work, is the default for classification, extraction, summarisation and first-pass agent steps. Flash is for the steps where a wrong answer costs more than the token saving: hard coding tasks, long-horizon agent runs, and final-answer generation. A common split — 80% of tokens on Nano, 20% on Flash — costs 60% of an all-Flash bill for the same token volume, because Nano tokens are half price. Both share the 1M context window, so routing does not force a context redesign." },
  { q: "What is not confirmed yet?", a: "General-availability timing, final (non-preview) pricing, batch-API rates for these two models, and any regional-inference surcharge on the preview were not stated in the announcement or model docs checked on 18 December 2026, so this page does not assert them. Independent benchmark reproductions also do not exist yet at launch. If you are budgeting a production system, treat the preview prices as a planning figure and re-check Mistral's pricing page before committing." },
];
const faqJson = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const articleJson = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Mistral 5 Flash and Nano Pricing Calculator', description: 'What Mistral 5 Flash ($0.21/$0.025/$0.60 per million tokens) and Nano (exactly half) cost per month, with cache-hit math, specs and licence notes.', author: { '@type': 'Organization', name: 'Agent Tools' }, publisher: { '@type': 'Organization', name: 'Agent Tools' }, datePublished: '2026-12-18', dateModified: '2026-12-18' };
export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Mistral 5 Flash &amp; Nano · 17 Dec 2026</p>
      <h1>Mistral 5 Flash &amp; Nano Pricing Calculator</h1>
      <p className="lead">Mistral announced the Mistral 5 preview on 17 December 2026, built with NVIDIA and the Nemotron Coalition: <strong>Flash</strong>, a 422B open-weight MoE (24B active) for agentic and coding work, and <strong>Nano</strong>, a 95B MoE (6.7B active) that Mistral says runs on a single NVIDIA Hopper GPU. Both carry a 1M-token context window. The pricing is unusually tidy — Nano is exactly half of Flash on every rate — so the real decision is routing: which steps of your agent actually need the bigger model?</p>
      <div className="prose">
        <h2>Monthly cost calculator: Flash vs Nano</h2>
        <p>Defaults: 100M input tokens a month, half served from cache, 20M output — $23.75 on Flash, $11.88 on Nano. Move the cache share and watch the cached-input rate ($0.025 Flash, $0.0125 Nano) do its work; agent loops that resend a long system prompt and tool list are exactly the traffic that benefits.</p>
        <Calculator />
        <h2>The rate card and specs</h2>
        <table><thead><tr><th>Item</th><th>Mistral 5 Flash</th><th>Mistral 5 Nano</th></tr></thead><tbody>
          <tr><td>Input, per 1M tokens</td><td>$0.21</td><td>$0.105</td></tr>
          <tr><td>Cached input, per 1M tokens</td><td>$0.025</td><td>$0.0125</td></tr>
          <tr><td>Output, per 1M tokens</td><td>$0.60</td><td>$0.30</td></tr>
          <tr><td>Total / active parameters</td><td>422B / 24B</td><td>95B / 6.7B</td></tr>
          <tr><td>Context / max output</td><td>1M / 256K</td><td>1M / 256K</td></tr>
          <tr><td>Status</td><td>Public Preview, v5.0</td><td>Public Preview, v5.0</td></tr>
          <tr><td>Self-hosting</td><td>Open weights (Hugging Face), multi-GPU scale</td><td>Open weights; single NVIDIA Hopper GPU per Mistral</td></tr>
          <tr><td>Licence</td><td colSpan={2}>Mistral Ecosystem Open-Weight 5 (modified MIT) — free unless you are a model hoster or big company making a lot of money from them</td></tr>
        </tbody></table>
        <h2>Worked examples</h2>
        <table><thead><tr><th>Monthly traffic</th><th>Flash</th><th>Nano</th></tr></thead><tbody>
          <tr><td>10M in (no cache) + 2M out</td><td>$3.30</td><td>$1.65</td></tr>
          <tr><td>100M in (no cache) + 20M out</td><td>$33.00</td><td>$16.50</td></tr>
          <tr><td>100M in (50% cached) + 20M out</td><td>$23.75</td><td>$11.88</td></tr>
          <tr><td>1B in (80% cached) + 200M out</td><td>$182.00</td><td>$91.00</td></tr>
          <tr><td>80% Nano / 20% Flash split of the row above</td><td colSpan={2}>$109.20 blended — 60% of the all-Flash bill</td></tr>
        </tbody></table>
        <p>Two consequences worth planning around. First, cache hit rate is the biggest lever after model choice: at 80% cached input, the 1B-token month drops from $330 uncached to $182 on Flash, because cached input is roughly an eighth of the fresh-input price. Agent harnesses with stable system prompts and tool schemas should structure prompts so the stable prefix actually caches. Second, Nano&rsquo;s single-GPU footprint changes the build-vs-buy line: steady high-volume traffic can move to a fixed-cost self-hosted Nano, reserving paid Flash calls for hard steps — but only after reading the modified-MIT licence terms for your use case.</p>
        <h2>Quality claims, labelled</h2>
        <p>Mistral quotes Flash at 40.4 on the Artificial Analysis Intelligence Index, matching the latest DeepSeek, GLM and Qwen models at a smaller size, and reports internal results — 77% on 200 held-out merged-PR coding tasks from its own monorepo, versus 60% for Mistral Large 4, with Nano ahead of Large 4 at over 15x the speed. Those internal figures are vendor-run and not independently reproduced; treat them as a reason to evaluate, not as a guarantee. What is directly verifiable today: the sizes, the 1M context, the preview prices, the licence summary, and availability via Hugging Face weights, OpenRouter, the Mistral platform and paid Mistral Vibe.</p>
        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}
        <h2>Sources</h2>
        <ul>
          <li>Mistral announcement, mistral.ai/news/mistral-5 (published 17 December 2026, read 18 December 2026): preview status, NVIDIA/Nemotron Coalition partnership, Flash 422B/24B active, Nano 95B/7B active and single-Hopper claim, preview prices Flash $0.21/$0.025/$0.60 and Nano $0.105/$0.0125/$0.30 per million tokens, Mistral Ecosystem Open-Weight 5 licence summary, AA Intelligence Index 40.4 for Flash, internal PR-task evaluation figures.</li>
          <li>Mistral model docs, docs.mistral.ai/models/mistral-5-flash and /mistral-5-nano (read 18 December 2026): Public Preview v5.0, Nano 95B/6.7B active, 1M context, 256K max output, chat/function-calling/structured-outputs/agents features.</li>
          <li>Not stated and deliberately not asserted: general-availability date, final pricing, batch rates and regional surcharges for the preview, and independent benchmark reproductions.</li>
        </ul>
        <p><em>Data checked: 2026-12-18. Preview pricing changes — re-check Mistral&rsquo;s pricing before budgeting. A fuller multi-page guide lives at <a href="https://mistral-5-online.vercel.app/">mistral-5-online.vercel.app</a>.</em></p>
        <h2>Related tools</h2>
        <p>Pricing a whole agent loop rather than one model? Use the <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link>, or compare the <Link href="/deepseek-v4-1-flash-1214">DeepSeek V4.1 Flash 1214 calculator</Link> for the open-weight alternative Mistral is aiming at.</p>
      </div>
    </div>
  );
}
