import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Wiro AI: Give Your AI Agent Its Own Computer',
  description:
    'Wiro AI gives every AI agent its own computer in the cloud: a private pod that installs software, browses the web, and works 24/7. Plans from $5 a month.',
  alternates: { canonical: '/wiro-ai/' },
};

const faqs = [
  {
    q: 'What is Wiro AI?',
    a: 'Wiro AI is a platform where every AI agent gets its own computer in the cloud. Unlike a chatbot that lives in a chat window, each Wiro agent runs in a private pod where it installs real software, browses the web, and finishes work like a person — ads, review replies, videos, newsletters, product listings — on a schedule, around the clock, while your own laptop is off. Underneath the agents sits a catalog of 1,000+ image, video, speech, music, 3D, and language models, also open to developers through one API and an MCP server. It launched on Product Hunt on 3 December 2026.',
  },
  {
    q: 'How does a Wiro agent\u2019s private computer work?',
    a: 'When you deploy an agent template — or build a custom one — Wiro creates a personal instance tied to your account. Each instance runs in its own isolated environment with its own credentials, configuration, conversation history, billing, and per-model token-rate profile, and its own computer in the cloud with a web browser the agent works in. You can watch that computer from the Wiro panel, and take control of it from the chat. Every instance is fully isolated: your credentials, conversations, and data are never shared with other users. Give the agent Scheduled Tasks and it keeps going 24/7 on autopilot.',
  },
  {
    q: 'What does $5 a month actually include?',
    a: 'The Starter plan is $5 a month and includes $5 of AI usage a month, plus 250 MB of disk for the agent\u2019s workspace. Pro is $30 a month with $30 of included AI usage and 500 MB; Max is $100 a month with $100 of included usage and 1 GB. The plan is bought per agent and paid from your Wiro balance, and every skill and connector works on every plan — turning skills on or off never changes the price. A plan period lasts 30 days; included usage left over at the end of a period does not carry over. Once the included usage is used up, the agent runs on your Wiro balance.',
  },
  {
    q: 'Which ready-made agents can I deploy?',
    a: 'The marketplace at wiro.ai/agents/browse lists ready-made agents for the work you would hand to an agency or a freelancer: Google Review Manager, Video Creator, TikTok Ads Manager, Voice Receptionist, Lead Generation Manager, Newsletter Manager, Meta Ads Manager, Google Ads Manager, Social Manager, Push Notification Manager, Blog Content Editor, App Review Support, and App Event Manager. Each template defines the agent\u2019s default skill set and required credentials. Deploying one is three steps — choose the agent, connect your platforms, click deploy — and the marketplace says under a minute. You can also build a custom agent from scratch, picking the skill set yourself, through the web wizard or the API.',
  },
  {
    q: 'How is Wiro AI different from n8n Nod?',
    a: 'Same idea — an agent with its own computer — different ownership. Nod by n8n is open-source and runs on a private VM on your own machine: you host the computer and pay the model providers yourself, with a $5 check-in that reports what you spent. Wiro is hosted: Wiro runs the computer, and the plan price includes the AI usage, so the $5 Starter plan is the whole running cost until the included usage is spent. Wiro also ships ready-made agents with their skills pre-built, while Nod is a blank personal agent you shape yourself. Both are for repeat work rather than one-off chats; the choice is whether you want to own the machine or rent the computer with the agent.',
  },
  {
    q: 'Can developers use Wiro\u2019s models without the agents?',
    a: 'Yes. Every model takes the same kind of request through one REST API, and LLMs are served on an OpenAI- and Anthropic-compatible endpoint, so existing SDK code only needs a new base URL. The catalog lists 1,000+ models including Kling, Veo, Seedance, FLUX, Nano Banana, and ElevenLabs voices, plus open models Wiro runs on its own GPUs. There are SDKs for Flutter, React Native, Swift, and Kotlin, a Node.js client, an MCP server for Claude Code, Cursor, and other assistants (59 typed tools), an n8n node, a Zapier app, and a browser extension for Chrome and Firefox. Billing is prepaid: each model has its own price per request, second, token, or output, and the full list is public.',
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
  headline: 'Wiro AI: Give Your AI Agent Its Own Computer',
  description:
    'What Wiro AI is, how the private pod works, the ready-made agents, what the $5 / $30 / $100 plans include, the 1,000+ model API and MCP server, and how it compares with n8n Nod.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Wiro AI · 3 Dec 2026</p>
      <h1>Wiro AI: Give Your AI Agent Its Own Computer</h1>
      <p className="lead">
        Most AI agents live in a chat window and stop when you close the tab.
        Wiro AI gives every agent its own computer in the cloud: a private pod
        where it installs real software, browses the web, and does the work
        you would hand to an agency — ads, review replies, videos, newsletters,
        product listings — on a schedule, 24/7, while your laptop is off. It
        launched on Product Hunt on 3 December 2026, with agent plans from $5 a
        month.
      </p>

      <div className="prose">
        <h2>What Wiro AI does</h2>
        <p>
          The pitch is one sentence: a computer per agent, not a chat per
          agent. Each Wiro agent is an autonomous assistant that keeps running
          on Wiro — it maintains conversation memory, connects to external
          services, and uses tools to complete tasks on your behalf. The
          difference from a one-shot model run is the machine underneath: a
          private pod per agent, where the agent installs and uses real
          software and finishes work like a person. Give it Scheduled Tasks
          and it keeps going on autopilot; open the agent&rsquo;s screen from the
          chat to watch it work, or take control yourself.
        </p>
        <p>
          The work it is aimed at is the repeatable kind a small team or an
          agency would otherwise outsource: ad campaigns with daily reports,
          answering Google and app-store reviews in the customer&rsquo;s language,
          newsletters, social posts, lead outreach, and turning a website or
          document into a share-ready video. The founder&rsquo;s headline example
          is that one agent independently produced and published a 10-minute
          YouTube video — that is the founder&rsquo;s claim, not a verified result,
          and the guide treats it as a demo of the shape of the work, not a
          promise.
        </p>

        <h2>How the private pod works</h2>
        <p>
          Deploying an agent creates a personal instance tied to your account.
          Each instance runs in its own isolated environment with its own
          credentials, configuration, conversation history, billing, and
          per-model token-rate profile — and its own computer in the cloud with
          a web browser the agent works in. The people who manage the agent can
          watch that computer from the Wiro panel, and an app built on the API
          can show it to its own users. Every instance is fully isolated: your
          credentials, conversations, and data are never shared with other
          users.
        </p>
        <p>
          There are two ways to get an agent. The marketplace is the fast one:
          pick a ready-made template, connect the platforms it needs, click
          deploy — the marketplace says under a minute, with no technical
          knowledge required. The custom route is the web wizard at
          wiro.ai/agents/build, or the API (<code>POST /UserAgent/Deploy</code>{' '}
          with <code>custom: true</code>), where you pick the skill set
          yourself. Either way the agent runs on one of three plans, and the
          skills it has never change the price. For products built on Wiro,
          there are two deployment patterns: one instance per customer when
          each customer connects their own accounts, or one instance serving
          many users by session key when no per-user credentials are needed.
        </p>

        <h2>Ready-made agents</h2>
        <p>
          The marketplace at wiro.ai/agents/browse lists the agents below,
          each with its own page, default skills, and credential requirements.
          The count and descriptions below are from the catalog as read on 4
          December 2026:
        </p>
        <ul>
          <li><strong>Google Review Manager</strong> (Customer Support) — answer every Google review in your customer&rsquo;s language and protect your local rating.</li>
          <li><strong>Video Creator</strong> (Content Creation) — turn your website, app, dashboard, or document into a share-ready video.</li>
          <li><strong>TikTok Ads Manager</strong> (Paid Media) — manage TikTok Ads campaigns with daily reports and optimization.</li>
          <li><strong>Voice Receptionist</strong> (Productivity) — answer phone calls 24/7 with a real-time AI receptionist that knows your customers and books appointments.</li>
          <li><strong>Lead Generation Manager</strong> (Lead Generation) — find prospects, enrich contacts, and run personalized outreach sequences automatically.</li>
          <li><strong>Newsletter Manager</strong> (Email Marketing) — create and send engaging newsletters to your subscriber lists automatically.</li>
          <li><strong>Meta Ads Manager</strong> (Paid Media) — manage Meta Ads campaigns with daily reports and optimization.</li>
          <li><strong>Google Ads Manager</strong> (Google Ads) — create, optimize, and report on Google Ads campaigns with daily insights.</li>
          <li><strong>Social Manager</strong> (Content Creation) — schedule and manage posts across all your social media accounts.</li>
          <li><strong>Push Notification Manager</strong> (Mobile Marketing) — send targeted push notifications to engage and retain your users.</li>
          <li><strong>Blog Content Editor</strong> (Content Creation) — create and publish SEO-optimized blog content for your website.</li>
          <li><strong>App Review Support</strong> (Customer Support) — respond to app store reviews automatically and boost your ratings.</li>
          <li><strong>App Event Manager</strong> (Mobile Marketing) — automate in-app events for App Store and Google Play.</li>
        </ul>

        <h2>What it costs</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Price / month</th><th>AI usage included / month</th><th>Disk</th></tr>
          </thead>
          <tbody>
            <tr><td>Starter</td><td>$5</td><td>$5</td><td>250 MB</td></tr>
            <tr><td>Pro</td><td>$30</td><td>$30</td><td>500 MB</td></tr>
            <tr><td>Max</td><td>$100</td><td>$100</td><td>1 GB</td></tr>
          </tbody>
        </table>
        <p>
          Each plan includes its own price in AI usage: Pro costs $30 a month
          and includes $30 of AI usage a month. The plan is bought per agent
          and paid from your Wiro balance — a card only adds funds to the
          balance, and the smallest deposit is $20. A plan period lasts 30
          days and renews from the balance; included usage left over at the
          end of a period does not carry over. Once the included usage is used
          up, the agent runs on the balance. Moving to a higher plan starts
          now and charges the difference for the time left; moving down takes
          effect at the next renewal. If the balance cannot pay a renewal, the
          plan stays active for up to a day while Wiro retries, then the agent
          stops. Prices read from the official API docs on 4 December 2026.
          The Product Hunt launch lists code PRODUCTHUNT25 — $25 credit when
          you top up $25 or more — as a launch offer; that code is as listed
          in the 4 December 2026 keyword roundup and was not re-checked on the
          live Product Hunt page here, so confirm it before relying on it.
        </p>

        <h2>The model layer underneath</h2>
        <p>
          The agents sit on a model catalog of 1,000+ image, video, speech,
          music, 3D, and language models, including Kling, Veo, Seedance,
          FLUX, Nano Banana, and ElevenLabs voices, plus open models Wiro runs
          on its own GPUs. LLMs from OpenAI, Anthropic, Google, Qwen, and
          DeepSeek are served on an OpenAI- and Anthropic-compatible endpoint,
          so existing SDK code only needs a new base URL. Models can be chained
          into workflows — a graph of steps that runs as one job and can resume
          if a step fails. Billing for models is prepaid and per model: each
          one has its own price per request, second, token, or output, and the
          full list is public.
        </p>
        <p>
          For developers, the same surface is available as a REST API, an MCP
          server for Claude Code, Cursor, and other assistants (59 typed
          tools, self-hosted via <code>npx -y @wiro-ai/wiro-mcp@latest</code>),
          SDKs for Flutter, React Native, Swift, and Kotlin, a Node.js client,
          an n8n node, a Zapier app, and a browser extension for Chrome and
          Firefox. Teams get a shared wallet with spend limits.
        </p>

        <h2>How it compares</h2>
        <p>
          The closest comparison is <Link href="/nod-by-n8n">Nod by n8n</Link>,
          which launched a month earlier on the same idea — a personal agent
          with its own computer. Nod is open-source and runs on a private VM
          on your own machine, with 200+ connections; you pay the model
          providers yourself, and a $5 check-in reports what you spent. Wiro
          is hosted: Wiro runs the computer, the plan price includes the AI
          usage, and ready-made agents come with their skills pre-built. Nod
          is a blank agent you shape; Wiro is a catalog you deploy from. The
          other same-day launch, Aera, takes the agent-team route rather than
          the one-agent-one-computer route, and ranked #30 on Product Hunt
          that day against Wiro&rsquo;s launch — its pricing was not verified
          for this guide.
        </p>
        <p>
          The structural difference is who owns the machine and the bill. With
          Nod, the computer is yours and the model spend is a pass-through you
          see in your own provider invoices. With Wiro, the computer and the
          first $5 / $30 / $100 of usage are one subscription, and everything
          past that draws on a prepaid Wiro balance. That makes Wiro the
          simpler start — no VM to run — and Nod the cheaper floor for heavy
          use, if you are willing to host and to pay each model provider
          directly. The risk to watch in both is the same: an agent with a
          browser and your credentials is only as safe as the accounts you
          connect to it.
        </p>

        <h2>Limits to know before paying</h2>
        <ul>
          <li><strong>The $5 plan is a floor, not a cap.</strong> Starter includes $5 of AI usage; a busy agent spends past it and draws on your Wiro balance. Watch the balance, not just the plan price — and note the smallest deposit is $20, four times the Starter plan itself.</li>
          <li><strong>Included usage does not roll over.</strong> A quiet month does not bank credit for the next one, and the plan renews from the balance every 30 days whether or not the agent was busy.</li>
          <li><strong>Disk is small and counts.</strong> Starter gives the agent 250 MB for its workspace and generated media; chat history and system files do not count, but a full disk blocks new saves until the agent frees space or moves to a bigger plan.</li>
          <li><strong>The 10-minute video is a founder claim.</strong> The launch story — one agent independently producing and publishing a 10-minute YouTube video — comes from the founder, not from an independent test. Treat it as a demo of the shape of the work, not a measured result.</li>
          <li><strong>The launch code is not re-checked here.</strong> PRODUCTHUNT25 ($25 credit on a $25+ top-up) is as listed in the 4 December 2026 keyword roundup; confirm it on the live Product Hunt page before relying on it.</li>
          <li><strong>&ldquo;Agent with a computer&rdquo; is a shared idea, not a Wiro invention.</strong> n8n Nod shipped the same concept a month earlier as open source, and Aera launched the same day on an agent-team variant. The moat is the hosted catalog and the included usage, not the idea itself.</li>
        </ul>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Small teams and agencies with repeatable weekly work.</strong> Ads, review replies, newsletters, and social posts are the same job every week — exactly what a scheduled agent is for. The ready-made agents mean no skill-building before the first run.</li>
          <li><strong>Developers who want one API for 1,000+ models.</strong> The unified API and MCP server are usable without any agent at all, and the OpenAI- and Anthropic-compatible LLM endpoint means existing code only changes its base URL.</li>
          <li><strong>Anyone who has hit Nod&rsquo;s hosting trade-off.</strong> If you like the private-computer idea but do not want to run a VM and pay each model provider separately, Wiro&rsquo;s $5 Starter is the hosted version of the same idea.</li>
          <li><strong>Not for:</strong> anyone expecting the agent to be free — Starter is $5 a month with $5 of usage, and heavy agents draw on a prepaid balance on top; and anyone who needs the agent to stay inside a private network, since the computer lives in Wiro&rsquo;s cloud, not yours.</li>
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
          <li>Wiro API docs, Agent Overview (wiro.ai/docs/agent-overview, read 4 December 2026): each deployed agent runs in its own isolated environment with its own credentials, configuration, conversation history, billing, and per-model token-rate profile, and its own computer in the cloud with a web browser; watch the screen from the Wiro panel and take control; plans Starter $5 / $5 included usage / 250 MB, Pro $30 / $30 / 500 MB, Max $100 / $100 / 1 GB; plan bought per agent, paid from the Wiro balance, smallest deposit $20; 30-day periods, unused included usage does not carry over; skills and connectors never change the plan price; one instance per customer vs one instance per session patterns.</li>
          <li>Wiro agent marketplace (wiro.ai/agents/browse, read 4 December 2026): ready-made agents for the work you would hand to an agency or a freelancer; three steps — choose agents, connect platforms, click deploy under a minute; the 13 agents listed in this guide with their categories and descriptions.</li>
          <li>Wiro API docs, MCP self-hosted (wiro.ai/docs/mcp-self-hosted, read 4 December 2026): same 59 typed tools as the hosted MCP server; <code>npx -y @wiro-ai/wiro-mcp@latest</code> for Claude Code, Cursor, Claude Desktop, Windsurf, Kiro, and goose.</li>
          <li>Product Hunt, Wiro AI (producthunt.com/products/wiro-ai, page published 20 November 2026, updated 3 December 2026): &ldquo;Wiro gives every AI agent its own computer in the cloud&rdquo;; 1,000+ image, video, voice, and LLM models through one API and an MCP server; the 4 December 2026 keyword roundup records the 3 December 2026 launch and the PRODUCTHUNT25 launch code ($25 credit on a $25+ top-up) and the founder&rsquo;s 10-minute YouTube video claim — neither was directly re-checked on the live Product Hunt page here.</li>
          <li>Crunchbase and Softonic directory listings (read 4 December 2026): 1,000+ models including Kling, Veo, Seedance, FLUX, Nano Banana, and ElevenLabs voices; LLMs from OpenAI, Anthropic, Google, Qwen, and DeepSeek on OpenAI- and Anthropic-compatible endpoints; SDKs for Flutter, React Native, Swift, and Kotlin; n8n node and Zapier app. Directory copy, not the official site — model names are as listed there.</li>
        </ul>
        <p><em>Data checked: 2026-12-04. Vendor numbers (1,000+ models, the 10-minute video, the launch code) are the maker&rsquo;s claims — re-check the official pricing and docs pages before relying on them. Competition is an estimate: Google direct search was blocked by a robot-verification wall, and no direct SERP re-check was done in this run.</em></p>

        <h2>Related tools</h2>
        <p>
          If the question is whether to host the agent&rsquo;s computer yourself
          instead, read the{' '}
          <Link href="/nod-by-n8n">Nod by n8n guide</Link> — an open-source
          personal agent on your own private VM, 200+ connections, model fees
          paid by you. If the question is what the model calls will cost, use
          the{' '}
          <Link href="/ai-token-cost-calculator">AI token cost calculator</Link>{' '}
          — estimate per-call, daily, and monthly LLM spending from your own
          token counts and prices. And if you connect Wiro through MCP, check
          the{' '}
          <Link href="/mcp-token-calculator">MCP token budget calculator</Link>{' '}
          first — tool schemas and responses eat context before the agent does
          any work.
        </p>
      </div>
    </div>
  );
}
