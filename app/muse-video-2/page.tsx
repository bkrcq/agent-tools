import type { Metadata } from 'next';
import Link from 'next/link';
import Calculator from './calculator';
export const metadata: Metadata = {
  title: 'Muse Video 2 & Image 2 Cost Calculator',
  description: 'Muse Video 2 costs $0.08/sec out and $0.08/sec in for edits; Image 2 is $0.01/image. Calculate per-clip, edit and monthly cost.',
  alternates: { canonical: '/muse-video-2/' },
};
const faqs = [
  { q: "What are Muse Video 2 and Muse Image 2, and when did they launch?", a: "Muse Video 2 (model ID muse-video-2.0) and Muse Image 2 (model ID muse-image-2.0) are Meta's second-generation generative media models, released 16 December 2026 and rolling out in the Muse app and through the Meta Model API. Video 2 generates clips of 4 to 30 seconds (10 seconds by default) at 720p with synchronized audio, and can edit or continue an existing clip. Image 2 returns generated images, which is also how you would produce reference frames to steer a video." },
  { q: "How much does Muse Video 2 cost per clip?", a: "On the Meta Model API pricing page (dev.meta.ai/products/meta-model-api, checked 17 December 2026), Video 2 is $0.08 per second of output video. A default 10-second clip is $0.80, a 4-second clip is $0.32, and a maximum-length 30-second clip is $2.40. Reference images and reference audio you supply carry no separate charge per that page; synchronized audio is part of the generated clip, not a line item." },
  { q: "Why does editing a clip cost double?", a: "Because input video is billed at the same $0.08 per second as output. Editing or continuing a 30-second clip bills 30 input seconds ($2.40) plus 30 output seconds ($2.40), for $4.80 total \u2014 exactly twice the $2.40 of generating that clip fresh. The practical consequence: iterate on short clips and prompts first, and treat every edit pass on a long clip as buying the clip again. Three edit rounds on a 30-second clip cost $14.40 in edit charges alone." },
  { q: "How much does Muse Image 2 cost?", a: "$0.01 per image returned, per Meta's pricing page. One hundred generated reference images cost $1.00. That makes Image 2 cheap enough to storyboard every shot before committing to video seconds: ten candidate frames for a scene cost $0.10, less than two seconds of video output. Note the distinction \u2014 images you upload as references are not charged separately; the cent applies to images the model generates and returns." },
  { q: "What does Muse Video 2 cost in the Muse app?", a: "Meta has not announced consumer app pricing or usage limits for Video 2 and Image 2 as of 17 December 2026. The $0.08/second and $0.01/image figures on this page are Meta Model API prices from Meta's developer pricing page. Do not assume the app is free, unlimited, or priced the same way \u2014 this page will say so plainly until Meta publishes app terms." },
  { q: "How should a team budget a month of Muse Video 2?", a: "Multiply clips per day by days and by the per-clip figure, and split new generations from edits because edits cost double. Example: 20 new 10-second clips a day for 30 days is 600 clips \u00d7 $0.80 = $480/month. If half of those are instead 10-second edits at $1.60, the same volume costs $720/month. Add Image 2 storyboarding at a cent per frame \u2014 even 5 frames per clip only adds $30/month at that volume. The calculator above does this arithmetic with your own numbers." },
];
const faqJson = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
const articleJson = { '@context': 'https://schema.org', '@type': 'Article', headline: 'Muse Video 2 and Muse Image 2 Cost Calculator', description: 'What Muse Video 2 costs ($0.08 per output second, $0.08 per input second on edits, so edits bill double) and Muse Image 2 ($0.01 per image), with a per-clip and monthly calculator.', author: { '@type': 'Organization', name: 'Agent Tools' }, publisher: { '@type': 'Organization', name: 'Agent Tools' }, datePublished: '2026-12-17', dateModified: '2026-12-17' };
export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Muse Video 2 · 16 Dec 2026</p>
      <h1>Muse Video 2 Cost Calculator: Edits Bill Both Sides</h1>
      <p className="lead">Meta released Muse Video 2 and Muse Image 2 on 16 December 2026, rolling out in the Muse app and the Meta Model API. The API pricing has one trap worth knowing before you budget: Video 2 is $0.08 per second of output video <em>and</em> $0.08 per second of input video, so editing or continuing a clip bills both sides. A fresh 30-second clip is $2.40; editing that same clip is $4.80. Image 2, by contrast, is a flat $0.01 per image returned — cheap enough to storyboard everything first. Consumer app pricing and limits have not been announced.</p>
      <div className="prose">
        <h2>Muse Video 2 + Image 2 cost calculator</h2>
        <p>Defaults are the model defaults: a new 10-second clip, 20 clips a day, 30 days — $0.80 per clip, $480 a month. Flip the mode to edit and the per-clip price doubles on the spot; that doubling is the whole story of this pricing page.</p>
        <Calculator />
        <h2>The pricing rules that matter</h2>
        <table><thead><tr><th>Item</th><th>Price (Meta Model API)</th></tr></thead><tbody>
          <tr><td>Muse Video 2 output (muse-video-2.0)</td><td>$0.08 per second</td></tr>
          <tr><td>Muse Video 2 input video (edit / continue)</td><td>$0.08 per second — billed on top of output</td></tr>
          <tr><td>Muse Image 2 (muse-image-2.0)</td><td>$0.01 per image returned</td></tr>
          <tr><td>Reference images / audio you supply</td><td>No separate charge per Meta&rsquo;s pricing page</td></tr>
          <tr><td>Clip length</td><td>4–30 seconds, 10 by default, 720p, synchronized audio</td></tr>
          <tr><td>Muse app pricing / limits</td><td>Not announced as of 17 Dec 2026</td></tr>
        </tbody></table>
        <h2>Worked examples</h2>
        <table><thead><tr><th>Job</th><th>Math</th><th>Cost</th></tr></thead><tbody>
          <tr><td>4s new clip (minimum)</td><td>4 × $0.08</td><td>$0.32</td></tr>
          <tr><td>10s new clip (default)</td><td>10 × $0.08</td><td>$0.80</td></tr>
          <tr><td>30s new clip (maximum)</td><td>30 × $0.08</td><td>$2.40</td></tr>
          <tr><td>10s edit / continue</td><td>10 × $0.08 in + 10 × $0.08 out</td><td>$1.60</td></tr>
          <tr><td>30s edit / continue</td><td>30 × $0.08 in + 30 × $0.08 out</td><td>$4.80</td></tr>
          <tr><td>100 Image 2 storyboard frames</td><td>100 × $0.01</td><td>$1.00</td></tr>
          <tr><td>20 new 10s clips/day, 30 days</td><td>600 × $0.80</td><td>$480/month</td></tr>
        </tbody></table>
        <p>Two workflow consequences. First, edits are the expensive verb: every revision pass on a long clip costs as much as generating it twice, so lock composition with Image 2 frames (a cent each) and short test clips before committing to a 30-second render you will then edit. Second, continuation chains compound — extending a clip in three 10-second steps bills input seconds on every step, so a single 30-second generation ($2.40) is cheaper than building the same length by continuation whenever the model can hold the shot.</p>
        <h2>What is not known yet</h2>
        <p>Meta has not announced Muse app pricing, free-tier limits, or rate limits for either model, and this page does not guess at them. Any quality or ranking claims in launch material are Meta&rsquo;s own until independent evaluations appear. What is directly verifiable today is the API price list, the model IDs (muse-video-2.0, muse-image-2.0), the 4–30 second clip range at 720p with synchronized audio, and the 16 December 2026 release rolling out across the Muse app and Meta Model API.</p>
        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (<div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>))}
        <h2>Sources</h2>
        <ul>
          <li>Meta Model API pricing page, dev.meta.ai/products/meta-model-api (read 17 December 2026): Muse Video 2 at $0.08 per output second and $0.08 per input-video second, Muse Image 2 at $0.01 per image returned, reference images/audio with no separate charge, model IDs muse-video-2.0 and muse-image-2.0.</li>
          <li>Meta release information, 16 December 2026: Muse Video 2 and Muse Image 2 released, rolling out in the Muse app and Meta Model API; clips 4–30 seconds (10 default), 720p, synchronized audio.</li>
          <li>Not announced and deliberately not asserted: Muse app consumer pricing and usage limits, free-tier terms, API rate limits, and any independent quality ranking versus other video models. No competitor price comparison is made on this page because none was verified from a primary source for this update.</li>
        </ul>
        <p><em>Data checked: 2026-12-17. Pricing changes — re-check Meta&rsquo;s pricing page before budgeting. A fuller multi-page guide lives at <a href="https://muse-video-2-online.vercel.app/">muse-video-2-online.vercel.app</a>.</em></p>
        <h2>Related tools</h2>
        <p>Budgeting a whole agent or media pipeline rather than one model? Use the <Link href="/ai-agent-cost-calculator">AI agent cost calculator</Link> or the <Link href="/ai-token-cost-calculator">AI token cost calculator</Link> at your own rates.</p>
      </div>
    </div>
  );
}
