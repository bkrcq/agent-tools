import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';
export const metadata: Metadata = {
  title: 'Gemini Decision 2 Pricing Calculator',
  description: 'Gemini Decision 2 costs $0.10 per 1M input tokens, $0 output. Calculate per-question cost, migration changes vs Decision 1, and limits.',
  alternates: { canonical: '/gemini-decision-2/' },
};
const faqs = [
  { q: "What is Gemini Decision 2 and when did it launch?", a: "Gemini Decision 2 (model code gemini-decision-2) is Google DeepMind's second decision model, released 15 December 2026 through the Gemini Decisions API in Google AI Studio, with public preview in Gemini for business on Google Cloud. Unlike a generative model, it writes nothing: you send one shared input (text, image, audio, video or PDF) plus fixed yes/no, multiple-choice or rubric questions, and it returns calibrated probability scores for each option in one pass, with zero output tokens. Google says more than 30 billion decisions had been scored through the API in its first month." },
  { q: "How much does Gemini Decision 2 cost?", a: "The paid tier is $0.10 per million input tokens and $0 for output tokens \u2014 the same price as Gemini Decision 1. The shared input is billed once per request no matter how many questions you ask against it; each question adds only its own instructions and criteria tokens. There are no output-token or variable thinking-token charges, so the bill is predictable from input size alone. Google AI Studio has a no-cost tier for prototyping; free-tier data may be used to improve Google's products, while paid-tier data is not. There is no context caching and no Batch API, so resending a large input in a new request bills it in full again." },
  { q: "What changed versus Gemini Decision 1?", a: "Three things. Accuracy: Decision 2 ties for the top spot on the Artificial Analysis Decision Index at 79, up 13 points from Decision 1, with the largest gains in multi-step reasoning, 256K long-context evaluation, rubric scoring, multilingual understanding and native multimodal tasks (Google's launch figures). Speed: end-to-end API latency drops to 120-170 ms. Output semantics: yes/no probabilities now span the full 0-to-1 range instead of Decision 1's 0.01-0.99 clamp, and rubric confidence is computed differently (spread-aware), so thresholds tuned on Decision 1 must be recalibrated on your own labelled examples before Decision 2 drives production logic." },
  { q: "What are the limits per request?", a: "One request takes a shared input of up to 262,144 tokens (Google's blog rounds this to 256K) across text, images, audio, video and PDFs, and up to 1,000 questions. Question types are noul (yes/no, returns a probability plus confidence), choice (single-select over 2-255 options) and score (ordered rubric over 2-255 levels). Each question is scored independently and cannot see the others. The API is v1beta, accessed via the google-genai SDKs (client.decisions.create) or through OpenRouter, LangChain, Vercel, LiteLLM, Pydantic AI, Pipecat, LiveKit and OpenCode." },
  { q: "Decision 2 or a generative LLM judge \u2014 which is cheaper?", a: "For fixed questions, Decision 2 usually wins on both cost and latency: one pass, no generated text to parse, no thinking tokens, and the shared input billed once for up to 1,000 questions. A worked example: a 20,000-token document with 50 questions at about 70 tokens each costs roughly $0.0024 per request, about $0.00005 per question. A generative judge pays input plus output on every call and typically needs one call per question or a long structured output. The trade-off is expressiveness: Decision 2 cannot explain itself, extract free text, or answer questions you did not fix in advance \u2014 keep a generative model for those, and route the fixed checks to Decision 2." },
  { q: "Are the accuracy claims independently verified?", a: "The headline score \u2014 79 on the Artificial Analysis Decision Index, tied for first, +13 over Decision 1 \u2014 is from Google's 15 December 2026 launch post; Artificial Analysis is a third-party evaluator, but the figure is quoted by the vendor at launch and this page treats it as a launch claim to validate on your own labelled set. Latency of 120-170 ms is likewise Google's number. What is directly verifiable from Google's own pages is the price ($0.10 per million input, $0 output), the model code, the question types and the availability in AI Studio and Gemini for business preview." },
];
const faqJson = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const articleJson = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Gemini Decision 2 Pricing Calculator & Migration Guide', description: 'What Gemini Decision 2 costs ($0.10 per million input tokens, $0 output, shared input billed once), a per-question cost calculator, what changed vs Decision 1, and the threshold recalibration migration requires.', author: { '@type': 'Organization', name: 'Agent Tools' }, publisher: { '@type': 'Organization', name: 'Agent Tools' }, datePublished: '2026-12-16', dateModified: '2026-12-16' };
export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Gemini Decision 2 · 15 Dec 2026</p>
      <h1>Gemini Decision 2: Pricing Calculator, vs Decision 1, Migration</h1>
      <p className="lead">Google released Gemini Decision 2 on 15 December 2026: a model that judges instead of writing. Send one shared input — document, image, audio, video or PDF — plus up to 1,000 fixed yes/no, multiple-choice or rubric questions, and it returns calibrated probabilities in one pass at 120–170 ms, with zero output tokens. The price is unchanged from Decision 1: $0.10 per million input tokens, $0 output, shared input billed once per request. Accuracy is the headline (79 on the Artificial Analysis Decision Index, tied first, +13), but the operational catch is migration: probabilities now span the full 0–1 range and rubric confidence is computed differently, so Decision 1 thresholds need recalibrating.</p>
      <div className="prose">
        <h2>Gemini Decision 2 cost calculator</h2>
        <p>The defaults are a 20,000-token document scored with 50 questions at roughly 70 tokens of instructions and criteria each, 10,000 times a day — about $0.0024 per request, five thousandths of a cent per question. Move the question count and watch the per-question cost fall: the shared input is billed once however many questions ride on it.</p>
        <Calculator />
        <h2>The pricing rules that matter</h2>
        <table><thead><tr><th>Item</th><th>Gemini Decision 2</th></tr></thead><tbody>
          <tr><td>Input (all modalities), paid tier</td><td>$0.10 per 1M tokens</td></tr>
          <tr><td>Output</td><td>$0 — zero output tokens, no thinking-token charges</td></tr>
          <tr><td>Shared input</td><td>Billed once per request, regardless of question count</td></tr>
          <tr><td>Free tier</td><td>No-cost tier in Google AI Studio for prototyping (free-tier data may improve Google products; paid is not used that way)</td></tr>
          <tr><td>Context caching / Batch API</td><td>Not available — a resent input bills in full</td></tr>
        </tbody></table>
        <p>Two consequences follow. First, batch questions aggressively: fifty checks in one request cost barely more than five, while fifty separate requests resend the document fifty times. Second, there is no discount for repetition across requests, so a pipeline that re-scores the same large contract every hour pays full input every hour — cache the verdicts, not the tokens.</p>
        <h2>Decision 2 vs Decision 1</h2>
        <table><thead><tr><th></th><th>Decision 1 (Nov 2026)</th><th>Decision 2 (15 Dec 2026)</th></tr></thead><tbody>
          <tr><td>Price</td><td>$0.10 / 1M input, $0 output</td><td>Same</td></tr>
          <tr><td>AA Decision Index</td><td>66 (implied by +13)</td><td>79, tied for first — Google launch figure</td></tr>
          <tr><td>End-to-end latency</td><td>150–250 ms at launch</td><td>120–170 ms — Google figure</td></tr>
          <tr><td>Yes/no probability range</td><td>Clamped 0.01–0.99</td><td>Full 0–1</td></tr>
          <tr><td>Rubric confidence</td><td>Top level probability</td><td>Spread-aware (neighbouring split counts as more certain)</td></tr>
          <tr><td>Availability</td><td>AI Studio, Decisions API v1beta</td><td>AI Studio + Gemini for business public preview</td></tr>
        </tbody></table>
        <p>Google says the largest gains are in multi-step reasoning, 256K long-context evaluation, rubric scoring, multilingual understanding and native multimodal tasks — the exact areas where a judge model earns its keep: contract and transcript compliance checks, screen-state verification before an agent clicks, routing and tool selection, and reranking for search and RAG. Inside Google, YouTube recommendation quality checks and Shopping offer selection already run on the Decisions API, and Google reports more than 30 billion decisions scored in the API&rsquo;s first month.</p>
        <h2>Migration: recalibrate before you ship</h2>
        <ul>
          <li><strong>Swap the model code</strong> to <code>gemini-decision-2</code> — request shape is unchanged (<code>client.decisions.create</code>, v1beta).</li>
          <li><strong>Remove 0.01/0.99 assumptions.</strong> Parsers or assertions built on the old clamp will break on values like 0.004 or 0.997.</li>
          <li><strong>Re-tune every threshold</strong> on labelled examples from your own traffic, weighing false positives against false negatives per check. A cutoff that was safe at Decision 1 calibration is not automatically safe now.</li>
          <li><strong>Re-check rubric confidence gates</strong> separately — the spread-aware computation moves confidence even when the score itself barely changes.</li>
        </ul>
        <h2>Limits and integration</h2>
        <p>Per request: shared input up to 262,144 tokens, up to 1,000 questions, choice and score questions over 2–255 options or levels, each question scored independently. Access is through the Gemini Decisions API in Google AI Studio (with a Decisions API Playground), public preview in Gemini for business on Google Cloud, and integrations including OpenRouter, LangChain, Vercel, LiteLLM, Pydantic AI, Pipecat, LiveKit and OpenCode, plus the google-genai SDKs. For background on the API itself, see our <Link href="/gemini-decisions-api">Gemini Decisions API guide</Link> from the Decision 1 launch.</p>
        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}
        <h2>Sources</h2>
        <ul>
          <li>Google, &ldquo;Gemini Decision 2: A frontier decision model,&rdquo; 15 December 2026 (blog.google, read 16 December 2026): release date, $0.10 per 1M input tokens with $0 output, shared input billed once, no-cost AI Studio tier, 120–170 ms latency, Artificial Analysis Decision Index 79 tied for first (+13), gains in reasoning/long-context/rubric/multilingual/multimodal, 30 billion decisions in the API&rsquo;s first month, availability in AI Studio and Gemini for business public preview, model code gemini-decision-2, integration list.</li>
          <li>Google AI Studio model documentation for gemini-decision-2 and the Decisions API guide, as cross-reported in launch coverage read 16 December 2026: 262,144-token input limit, 1,000 questions per request, noul/choice/score types with 2–255 options, full 0–1 probability range (Decision 1 clamped 0.01–0.99), spread-aware rubric confidence, no context caching or Batch API, free-tier data may improve Google products while paid-tier data is not used that way.</li>
          <li>Decision 1 baseline from this site&rsquo;s November 2026 coverage: launched 11 November 2026 at the same $0.10/$0 price, 150–250 ms end-to-end latency, up to 1,000 questions, 256K shared input.</li>
          <li>Daily keyword-mining report, 16 December 2026: Gemini Decision 2 Top1 — HN roughly 160 points on 15 December, competition medium (estimate; no direct SERP re-check was done in this run).</li>
          <li>Unconfirmed and deliberately not asserted: independent reproduction of the 79 Decision Index score; free-tier rate limits for Decision 2 specifically; data-residency and retention terms on the business preview endpoints beyond preview status.</li>
        </ul>
        <p><em>Data checked: 2026-12-16. Pricing and limits change — re-check Google&rsquo;s pricing page before budgeting. A fuller multi-page guide to this model lives at <a href="https://gemini-decision-2-online.vercel.app/">gemini-decision-2-online.vercel.app</a>.</em></p>
        <h2>Related tools</h2>
        <p>Budgeting a whole agent loop rather than one judge call? Use the <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link> or the <Link href="/ai-token-cost-calculator">AI token cost calculator</Link> at your own rates.</p>
      </div>
    </div>
  );
}
