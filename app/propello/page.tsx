import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Propello: Build Apps on Your Claude/Codex Subscription',
  description:
    'Propello connects your Claude, Codex, Gemini or Cursor subscription to a cloud workspace via MCP, so you build and host apps for a flat $8 per live app a month.',
  alternates: { canonical: '/propello/' },
};

const faqs = [
  {
    q: 'What is Propello?',
    a: 'Propello is a hosting layer for AI-built apps. Instead of buying a separate app-builder subscription that meters every prompt in credits, you connect the Claude, Codex, Gemini, Cursor or Antigravity subscription you already pay for through MCP (https://app.propello.app/mcp). Propello provisions a cloud workspace with sign-in, a database, file uploads and shareable preview links, and your AI builds and iterates inside its own chat. It launched on Product Hunt on 5 December 2026 and finished #11 on the day’s leaderboard.',
  },
  {
    q: 'How much does Propello cost?',
    a: 'Building is free: up to 3 projects with 2 build hours a month, no card required. A live app costs a flat $8 a month (the Launch plan) — 40 build hours a month, 500,000 monthly visits, a custom domain, sign-in, 2 GB of database storage and 10 GB of file storage. Propello frames the total as $8 plus your roughly $20 AI subscription, or $28 a month. Each live app is billed separately, so three live apps cost $24 a month plus your AI subscription.',
  },
  {
    q: 'Which AI subscriptions work with Propello?',
    a: 'Claude, ChatGPT/Codex, Gemini, Cursor and Antigravity, all through the same MCP endpoint. Sign-in from Claude or ChatGPT needs no terminal. Once an app is live, Propello says you can keep maintaining it from a free Claude or Codex account — worth confirming before you downgrade a paid plan, since free tiers have their own usage limits.',
  },
  {
    q: 'What happens when the 40 build hours run out?',
    a: 'Building pauses until the next month, while the live app stays online. That is the key difference from credit builders: the meter stops new work instead of stopping the app or demanding a top-up. The 40 hours are a monthly allowance per live app, so heavy months still hit a ceiling — it is a flat fee with a cap, not unlimited building.',
  },
  {
    q: 'What checks run before an app goes live?',
    a: 'Before traffic switches to your domain, Propello runs automated checks for mobile layout, SEO, speed, accessibility and security, tests a private staging build, keeps live API and Stripe keys out of the chat, and rolls back automatically if a health check fails. These are vendor-described checks — no independent test of a Propello launch has been published yet.',
  },
  {
    q: 'Can I leave Propello or host it myself?',
    a: 'Yes, in two ways. On Propello you can download a ZIP of your app or clone its repo with Git at any time. If you would rather not use Propello at all, the maker open-sourced the starter templates and AI plugins (TanStack App for full-stack apps, Astro Site for websites, and design/SEO/speed/accessibility/security skills for Claude and Codex) under github.com/propelloapp, configured for Cloudflare out of the box, and deployable on Vercel, Supabase or Resend — all of which offer free plans for early apps.',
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
  headline: 'Propello: Build Apps on Your Claude/Codex Subscription',
  description:
    'What Propello does, how the MCP workflow runs, what the $8 Launch plan includes, and how its flat per-app price compares with Lovable, Bolt and Hatchable — with the maker’s savings claims read carefully.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-05',
  dateModified: '2026-12-05',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Propello · 5 Dec 2026</p>
      <h1>Propello: Build Apps on the AI Subscription You Already Pay For</h1>
      <p className="lead">
        The pitch is a billing complaint, not a feature list. Maker Ankur built
        Propello because people were paying $100 to $200 a month on AI app builders
        while already paying about $20 a month for Claude, ChatGPT/Codex or Gemini.
        Propello does not sell you another AI: it sells the layer in between —
        hosting, sign-in, databases, preview links, security checks and custom
        domains — connected to the AI subscription you already have through MCP.
        Building is free, and a live app costs a flat $8 a month. It launched on
        Product Hunt on 5 December 2026 and finished #11 on the day&rsquo;s
        leaderboard.
      </p>

      <div className="prose">
        <h2>What Propello does</h2>
        <p>
          Lovable-style builders wrap two things into one browser interface: the AI
          that writes the code and the hosting that serves it. That is convenient,
          and it is also why they get expensive — they buy API tokens and resell
          them as credits, and hosting or backend usage often draws from the same
          pool. Every bug fix, layout change or retry consumes more credits, and
          active apps regularly reach $100 to $200 a month in plan upgrades and
          top-ups, according to the maker. Propello splits the two halves apart
          again: the AI you already pay for writes the code, and Propello provides
          the workspace and hosting around it.
        </p>
        <p>
          The connection is a single MCP endpoint,{' '}
          <code>https://app.propello.app/mcp</code>, which works with Claude, Codex,
          Gemini, Cursor and Antigravity. Propello provisions a cloud workspace for
          each app with sign-in, a database, file uploads and shareable preview
          links. Every edit and bug fix runs on the AI plan you already pay for, so
          iterating does not draw down a separate credit balance.
        </p>

        <h2>How it works</h2>
        <ol>
          <li>
            <strong>Connect once.</strong> Sign in from Claude, ChatGPT/Codex, Gemini
            or Cursor. No terminal is required with Claude or ChatGPT.
          </li>
          <li>
            <strong>Build and iterate in your AI chat.</strong> Describe the app and
            keep refining it in the same conversation. Propello&rsquo;s workspace gives
            the AI sign-in, a database, file storage and preview links to work with.
          </li>
          <li>
            <strong>Launch to your domain.</strong> Before traffic switches over,
            Propello runs automated checks for mobile layout, SEO, speed,
            accessibility and security, tests a private staging build, keeps your
            live API and Stripe keys out of the chat, and rolls back automatically
            if a health check fails.
          </li>
        </ol>
        <p>
          The launch checks are the part to watch in practice. A staging test and an
          automatic rollback are genuinely useful for an app built by a chat
          conversation, where a bad edit can take the whole thing down. But no
          independent launch test has been published yet, so treat the checks as
          vendor-described until someone runs a real app through them.
        </p>

        <h2>Pricing: $8 per live app, $28 all-in</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Price</th><th>What you get</th></tr>
          </thead>
          <tbody>
            <tr><td>Free</td><td>$0</td><td>Build and preview up to 3 projects, 2 build hours a month, no card needed.</td></tr>
            <tr><td>Launch</td><td>$8/month per live app</td><td>40 build hours a month, 500,000 monthly visits, custom domain, sign-in, 2 GB database storage, 10 GB file storage.</td></tr>
          </tbody>
        </table>
        <p>
          The arithmetic Propello wants you to do is $8 for Propello plus about $20
          for your Claude, Codex or Gemini subscription — $28 a month, against the
          $100 to $200 a month the maker says active apps reach on credit-based
          builders. Two details matter. First, the $8 is <em>per live app</em>: three
          live apps cost $24 a month before your AI subscription, so the saving
          shrinks as you ship more. Second, when the 40 build hours run out,
          building pauses until the next month while the live app stays online — the
          meter stops new work, not the app. And once an app is live, Propello says
          you can maintain it from a free Claude or Codex account, which would cut
          the recurring cost to the $8 alone; confirm the free tier&rsquo;s usage limits
          before relying on that.
        </p>

        <h2>Propello vs Lovable, Bolt and Hatchable</h2>
        <p>
          Propello is not the only tool in the &ldquo;bring your own AI&rdquo; lane.
          Hatchable does the same split — your Claude, ChatGPT or Cursor writes the
          app, Hatchable hosts it — for a flat $12 a month with unlimited published
          apps. The table compares the entry paid plan of each:
        </p>
        <table>
          <thead>
            <tr><th></th><th>Propello</th><th>Lovable</th><th>Bolt.new</th><th>Hatchable</th></tr>
          </thead>
          <tbody>
            <tr><td>Entry paid price</td><td>$8/month per live app</td><td>$25/month (Pro)</td><td>$25/month (Pro)</td><td>$12/month, unlimited apps</td></tr>
            <tr><td>What the meter counts</td><td>Build hours (40/month per app)</td><td>Credits (100/month)</td><td>Tokens (10M/month)</td><td>No meter — flat hosting</td></tr>
            <tr><td>Who supplies the AI</td><td>Your own subscription</td><td>Built in</td><td>Built in</td><td>Your own subscription</td></tr>
            <tr><td>What you build with</td><td>Your AI&rsquo;s chat, via MCP</td><td>Lovable&rsquo;s chat UI</td><td>Bolt&rsquo;s in-browser IDE</td><td>Your AI&rsquo;s chat, via MCP</td></tr>
            <tr><td>Code export</td><td>ZIP download or Git clone</td><td>GitHub sync</td><td>GitHub export</td><td>Real source, Git commit per deploy</td></tr>
          </tbody>
        </table>
        <p>
          Lovable&rsquo;s $25 Pro plan with 100 credits a month and Bolt&rsquo;s $25 Pro plan
          with 10 million tokens a month are third-party checks from November 2026;
          older guides still quote Bolt&rsquo;s $20 launch price, and all four vendors
          change prices often, so re-check before paying. The honest comparison is
          not $8 against $25: it is $28 all-in (Propello plus your AI subscription)
          against $25 for a builder that includes the AI, and Propello only wins
          that comparison if you were already paying for Claude, Codex or Gemini
          anyway. If you were not, Lovable or Bolt is the cheaper single
          subscription. Against Hatchable, Propello is cheaper for one live app
          ($8 vs $12) and more expensive from the second app on ($16 vs $12).
        </p>

        <h2>The $100–$200 claim, read carefully</h2>
        <p>
          The number doing the selling is the maker&rsquo;s: active apps on
          credit-based builders &ldquo;regularly reach $100 to $200/month in plan
          upgrades and top-ups.&rdquo; That is plausible for heavy users — a Pro plan
          plus top-ups adds up fast when every retry costs credits — but it is a
          vendor claim about other people&rsquo;s spending, not a measured average, and
          this page does not repeat it as a fact. The related claim, that a $20 AI
          subscription gives &ldquo;roughly 10x more building capacity&rdquo; than the same
          money in builder credits, is the same kind of claim: directionally
          believable, since a flat subscription is not metered per prompt, but the
          &ldquo;10x&rdquo; is not a measured figure. What is checkable is the price
          structure itself: flat per-app hosting with a build-hour cap, against
          per-prompt credit metering. Judge Propello on that, and on whether 40
          build hours a month covers your pace of edits.
        </p>

        <h2>The open-source escape hatch</h2>
        <p>
          The most reassuring part of the launch is what happens if you leave. On
          Propello, you can download a ZIP of your app or clone its repo with Git at
          any time — the code is yours, not locked in a proprietary export. And if
          you would rather skip Propello entirely, the maker open-sourced the
          starter templates and AI plugins: a TanStack App starter (web app with
          sign-in and database), an Astro Site starter (website), and design, SEO,
          speed, accessibility and security skills for Claude and Codex, all under
          github.com/propelloapp. The templates are configured for Cloudflare out
          of the box, and also deploy on Vercel, Supabase and Resend, which all
          offer free plans for early apps. That is a real exit: the same workflow,
          self-hosted, for the price of your AI subscription alone.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Already paying for Claude Pro, ChatGPT Plus or Gemini</strong> — the whole saving depends on it. If the AI subscription is a sunk cost, $8 a live app is genuinely cheap hosting with a builder attached.</li>
          <li><strong>Side projects and MVPs</strong> — one or two live apps, where 40 build hours a month is plenty and the per-app price stays below the alternatives.</li>
          <li><strong>People who iterate a lot</strong> — bug fixes and retries are the exact thing credit metering punishes, and Propello moves that cost onto a flat subscription.</li>
          <li><strong>Not for:</strong> anyone without an AI subscription (buy Lovable or Bolt instead — one subscription, AI included); anyone shipping many small live apps (the per-app price multiplies, and Hatchable&rsquo;s $12 unlimited plan wins from the second app); or anyone who needs more than 40 build hours a month on a single app.</li>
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
          <li>Product Hunt, Propello product page (producthunt.com/products/propello-2, read 5 December 2026): maker Ankur&rsquo;s launch post — the $100–$200/month claim, the MCP endpoint, the three-step workflow, Free and Launch plan details, the $28 total, the open-source templates, and the export options. Published 3 December 2026 (US Pacific); #11 on the 5 December daily leaderboard, per the day&rsquo;s keyword-mining report.</li>
          <li>Yavio.ai Propello directory listing (listed 4 December 2026): MCP endpoint https://app.propello.app/mcp, 24 tools (create_app, edit_file, release, rollback, screenshot and others).</li>
          <li>Analytics Insight, &ldquo;8 Best Alternatives to Replit for AI Coding in 2026&rdquo; (November 2026): Lovable Pro $25 a month with 100 credits; Codex included in ChatGPT plans.</li>
          <li>SuperApp, &ldquo;Bolt.new Pricing (Nov 2026)&rdquo; (checked 3 November 2026 against Bolt&rsquo;s pricing page): Bolt Pro $25 a month for 10 million tokens; older guides quoting $20 reflect the October 2024 launch price.</li>
          <li>Hatchable, Lovable alternative page (hatchable.com, read 5 December 2026): flat $12 a month for unlimited published apps, no message credits, real source with a Git commit per deploy.</li>
          <li>Unconfirmed and deliberately not asserted here: the &ldquo;10x more building capacity&rdquo; figure and the $100–$200/month typical spend (both maker claims); how Propello&rsquo;s pre-launch checks behave on a real app; whether a free Claude or Codex account is enough to maintain a live app in practice.</li>
        </ul>
        <p><em>Data checked: 2026-12-05. Prices move — re-check propello.app and the builders&rsquo; pricing pages before paying.</em></p>

        <h2>Related tools</h2>
        <p>
          If the agent doing the building runs on your own machine instead of the
          cloud, read the{' '}
          <Link href="/nod-by-n8n">Nod by n8n setup guide</Link> — a private VM,
          200+ connections, and the costs you still pay. If you want to give an AI
          agent its own computer in the cloud, read the{' '}
          <Link href="/wiro-ai">Wiro AI guide</Link> — a private pod per agent,
          ready-made agents, and plans from $5 a month. And if you are thinking of
          switching coding agents entirely, read the{' '}
          <Link href="/claude-code-to-pi">Claude Code to Pi switch guide</Link>{' '}
          first — it covers what you lose when you leave Claude Code behind.
        </p>
      </div>
    </div>
  );
}
