import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kilo Desktop: Run Coding Agents in Parallel',
  description:
    'Kilo Desktop runs several coding agents side by side in one window, each in its own git worktree, with 500+ models at provider rates. Free for individuals.',
  alternates: { canonical: '/kilo-desktop/' },
};

const faqs = [
  {
    q: 'What is Kilo Desktop?',
    a: 'Kilo Desktop is the desktop app for Kilo, the AI coding agent from Kilo Code (now part of Anaconda). It puts several coding-agent sessions, notebooks, diffs, terminals, a browser and git into one window, so you can run multiple agents in parallel instead of one at a time. Each session can work in its own isolated git worktree, and you get native access to more than 500 models — hosted models at provider rates, your own API keys, or models running on your own machine. It reached general availability on 17 November 2026, after a beta that began in October, and version 1.0.1 shipped on 7 December 2026.',
  },
  {
    q: 'How do parallel agents avoid stepping on each other?',
    a: 'Isolation is the mechanism, not a promise. When you start a session you pick a branch or give the session its own git worktree, so it works in a complete separate checkout; the worktree is cleaned up with the session. A Workspace Board shows every session as a card on a kanban you define yourself — Working, Requires approval, Requires input, Unread — and you can pop the board out onto a second monitor. A workspace is a named group of folders, so one agent can read your frontend, your API and your shared packages together without you copying files between windows.',
  },
  {
    q: 'What do the Plan, Code, Ask and Debug agents do?',
    a: 'They split the job by intent. Plan reads your project and returns a step-by-step implementation plan in its own pane without touching a line; approve it and Code takes over, splitting the plan into subtasks and running them in parallel with sub-agents you can open in their own panes to watch. Ask explains unfamiliar code without changing anything, and Debug finds what broke and fixes it. Custom agents cover whatever the four built-ins do not, and the Kilo Marketplace adds skills, MCP servers and custom agents you can install per workspace or everywhere.',
  },
  {
    q: 'How does review work — can I trust what five agents changed?',
    a: 'Review is built into the same window, which is the point. Chats, diffs, files, terminals and web pages open as tabs you arrange into split groups; keep the Changes pane beside the chat to see each edit land, run the test suite in a terminal next to it, and preview your dev server in the built-in browser. When the change looks right, Commit, push & PR does all three from the session header — Kilo writes the commit message and the pull request description from the actual diff, and asks before pushing to your default branch. Every turn in the chat is a checkpoint: Revert to here rolls back the conversation and its file changes. Approval is a dial, not a switch: Review first asks before editing files or running commands, High autonomy edits freely inside the workspace but still asks before running commands.',
  },
  {
    q: 'What does Kilo Desktop cost?',
    a: 'The platform itself is free for individuals. You pay only for model usage, at provider rates with no markup: bring your own API keys, use free models, run local models, or top up credits on the Kilo Gateway and use them across 500+ models. A 5% processing fee applies to card purchases of credits — top-ups and the optional Kilo Pass subscription — so a $20 credit purchase costs $21; seat subscriptions and non-card payments are excluded. Kilo Pass is an optional monthly subscription that converts 1:1 into credits plus bonus credits of up to 50%. Teams is $15 per user per month and Enterprise is custom. Cloud compute is separate: Code Review $0.33 an hour, Cloud Agent $0.60 (small) or $1.20 (standard) an hour, billed per second, with $5 needed in your credit balance to start a container.',
  },
  {
    q: 'Can I run models locally, and what does that cost?',
    a: 'Yes. The built-in Local Model Server runs open GGUF models on your own hardware behind an OpenAI-compatible endpoint — no Kilo account needed for the local server — and the Anaconda model catalog tells you which models fit your hardware before you download. Local inference costs you nothing beyond your own electricity: with your own keys or local models you pay Kilo nothing. If you would rather not choose, Auto Efficient checks your request against KiloBench, Kilo’s coding-agent benchmark, and sends it to the least expensive model proven capable of that kind of task.',
  },
  {
    q: 'How is Kilo Desktop different from Claude Code, Cursor or Codex?',
    a: 'The difference is structure, not a single feature. Claude Code, Cursor and Codex are built around one agent, one conversation, one vendor’s models, on a paid subscription. Kilo Desktop is built around many agents at once: parallel sessions in isolated worktrees, a board to track them, and a model picker with 500+ models from every major lab plus open-weight options, billed at provider rates with no seat fee for individuals. It also folds data work into the same app — live Jupyter notebooks the agent edits directly, conda environment management and Anaconda’s 19,000+ vetted packages — which the subscription tools do not try to be. What it does not claim is a better model: the same Claude or GPT model does the same work here as anywhere else. You are paying for orchestration and choice, not for a smarter agent.',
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
  headline: 'Kilo Desktop: Run Coding Agents in Parallel',
  description:
    'What Kilo Desktop does, how parallel sessions stay isolated in git worktrees, how Plan/Code/Ask/Debug agents split the work, what review looks like, and what it costs — with the vendor claims marked as such.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-11',
  dateModified: '2026-12-11',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Kilo Desktop · 10 Dec 2026</p>
      <h1>Kilo Desktop: Run Several Coding Agents Side by Side</h1>
      <p className="lead">
        Coding agents got good enough that writing the code stopped being the
        slow part. Keeping track of it became the slow part: one agent
        refactoring the API, another chasing a flaky test, a third sketching
        a new screen, spread across terminal tabs, editor windows and browser
        tabs you have to keep in sync by hand. Kilo Desktop puts all of it
        in one window — agent sessions, notebooks, diffs, terminals, a
        browser and git — with more than 500 models to choose from and a
        local model server for the code that should never leave your machine.
        It reached general availability on 17 November 2026, shipped version
        1.0.1 on 7 December, and launched on Product Hunt on 10 December
        2026 with the tagline “Run coding agents side by side in one
        window.”
      </p>

      <div className="prose">
        <h2>What Kilo Desktop does</h2>
        <p>
          Kilo Desktop is the desktop app for Kilo, the AI coding agent that
          started as an open-source VS Code extension (Kilo Code) and is now
          part of Anaconda, which acquired Kilo in July 2026. The desktop
          app is the same agent in a standalone window for macOS, Windows
          and Linux, built on Electron and React. It is designed around three
          things, in Kilo’s own words: running agents in parallel safely,
          reviewing faster, and getting from a finished change to a pull
          request without the busywork.
        </p>
        <p>
          The use case is the multi-agent working day. You open a project,
          start a few sessions, and ship something — or open a notebook,
          explore a dataset, and let what you learn feed the next build. A
          workspace is a named group of folders, so the agent can read your
          frontend, your API and your shared packages together, and check
          the API contract while it updates the client. Data science is not
          a second app: agents edit live Jupyter notebooks directly while
          you watch the cursor move through the cell, and built-in conda
          environment management plus Anaconda’s catalog of more than
          19,000 vetted packages get the project running.
        </p>

        <h2>How parallel work stays safe</h2>
        <p>
          Running two agents in one checkout is how you get two agents
          fighting over the same file. Kilo Desktop’s answer is isolation
          by default. When you start a session, pick a branch or give the
          session its own git worktree so it works in complete isolation —
          run five experiments side by side, keep the one that works, delete
          the rest — and the worktree is cleaned up with the session.
        </p>
        <p>
          Tracking is the other half. Every task gets its own session, and
          the sidebar shows what each one is doing: Working, Requires
          approval, Requires input, or Unread. Jump straight to the next
          session that needs you with a keystroke, pin the ones you are
          actively driving, and filter by status or pull request. When the
          list gets long, switch to the Workspace Board: name your own
          columns, drag sessions between them as work moves from idea to
          review to merged, and pop the board out into its own window on a
          second monitor. Kilo Desktop can also notify you when an agent
          finishes or needs you — only when you are not already looking, if
          you prefer — so you can step away from a long task without missing
          the moment it needs a decision.
        </p>

        <h2>Plan, then build</h2>
        <p>
          Kilo Desktop splits the work by intent instead of handing one
          agent a vague brief. Plan reads your project and returns a
          step-by-step implementation plan, opened in its own pane, without
          touching a line. Approve it and Code takes over, splitting the
          plan into subtasks and running them in parallel with sub-agents —
          you can open any sub-agent in its own pane to watch it work. Ask
          explains unfamiliar code without changing anything, and Debug finds
          what broke and fixes it. Custom agents cover whatever the four
          built-ins do not.
        </p>
        <p>
          The same parallel idea extends to the VS Code extension through
          Agent Swarms, where several agents build in parallel, share
          context and keep token costs down. On the desktop, the unit is the
          session: one task, one checkout, one agent, and a board to watch
          them all. The Kilo Marketplace carries skills, MCP servers and
          custom agents; install any of them for one workspace or for all of
          them, sign in to MCP servers right from settings, and MCP servers
          that ship interactive apps render right in the chat — the agent can
          show you mockups and diagrams inline while you design.
        </p>

        <h2>Review is built in</h2>
        <p>
          Chats, diffs, files, terminals and web pages all open as tabs,
          and you arrange them into split groups however the task needs.
          Keep the Changes pane beside the chat to see each edit land. Run
          the test suite in a terminal next to it. Preview your dev server
          in the built-in browser, DevTools included. For wide setups,
          carousel mode lets you scroll across panes at the width you choose,
          and any pane can pop out onto a second monitor. Once you find an
          arrangement that works, save it as a layout preset and apply it to
          any session.
        </p>
        <p>
          When the change looks right, Commit, push &amp; PR does all three
          from the session header. Kilo writes the commit message and the
          pull request description from the actual diff, and asks before you
          push to your default branch. Once the PR is open, its status shows
          on the session in the sidebar, so you always know which sessions
          have shipped. And when an agent goes sideways, every turn in the
          chat is a checkpoint: Revert to here rolls back the conversation
          and its file changes, and you can restore them if you change your
          mind.
        </p>
        <table>
          <thead>
            <tr><th>Approval mode</th><th>What the agent may do</th><th>What it still asks about</th></tr>
          </thead>
          <tbody>
            <tr><td>Review first</td><td>Nothing without asking</td><td>Editing files and running commands</td></tr>
            <tr><td>High autonomy</td><td>Edits freely inside the workspace</td><td>Running commands</td></tr>
          </tbody>
        </table>
        <p>
          You can switch between manual and automatic approval right from
          the composer whenever the stakes change. Everything has a shortcut
          and every shortcut can be remapped; queue your next prompts while
          the agent is still working, then pause, reorder or edit the queue
          before it runs. When you need your full editor, open any file in
          VS Code, Cursor, Zed or a JetBrains IDE in one click.
        </p>

        <h2>Models and pricing</h2>
        <p>
          Kilo splits its pricing into three parts — platform access, AI
          inference, and cloud compute — so you only pay for what you use.
          The platform is free for individuals. Inference is your choice:
          free models through Auto Free routing, local models, your own
          provider keys, Kilo Gateway credits, or the optional Kilo Pass
          subscription. Cloud compute is usage-based and separate.
        </p>
        <table>
          <thead>
            <tr><th>Part</th><th>What it costs</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Platform (individual)</td><td>$0</td><td>Desktop, VS Code, JetBrains, CLI and Cloud included</td></tr>
            <tr><td>Teams</td><td>$15 per user per month</td><td>Centralised billing, shared agents and provider keys, usage analytics</td></tr>
            <tr><td>Enterprise</td><td>Custom</td><td>SSO, SCIM, audit logs, model and geography controls</td></tr>
            <tr><td>Model usage (Gateway)</td><td>Provider rates, no markup</td><td>500+ models; a 5% processing fee applies to card purchases of credits</td></tr>
            <tr><td>Kilo Pass (optional)</td><td>Subscription, converts 1:1 into credits</td><td>Bonus credits up to 50%; also subject to the 5% card fee</td></tr>
            <tr><td>Local models</td><td>$0 to Kilo</td><td>Built-in Local Model Server, GGUF models on your hardware</td></tr>
            <tr><td>Cloud compute</td><td>$0.33–$1.20 an hour, per second</td><td>Code Review $0.33; Cloud Agent $0.60 small, $1.20 standard; $5 balance to start</td></tr>
          </tbody>
        </table>
        <p>
          The 5% fee is the number to remember when you budget: it applies
          to one-off top-ups, automatic top-ups and Kilo Pass purchases made
          by card — a $20 credit purchase costs $21 — and not to seat
          subscriptions or payments by invoice, wire or ACH. It is
          non-refundable, including when the associated credit purchase is
          refunded. Paid credits last a year; Kilo Pass bonus credits expire
          at the end of each monthly cycle, and only appear after you use
          your paid credits.
        </p>
        <p>
          If you would rather not choose a model for every task, Auto
          Efficient checks your request against KiloBench — Kilo’s coding
          agent benchmark for comparing models on end-to-end coding tasks —
          and sends it to the least expensive model proven capable of that
          kind of task. You can also bring any OpenAI- or
          Anthropic-compatible endpoint with your own key and custom headers,
          or connect Amazon Bedrock using credentials already on your
          machine. And the local route is genuinely local: the built-in
          Local Model Server runs open GGUF models on your own hardware
          behind an OpenAI-compatible endpoint, the Anaconda model catalog
          shows which models fit your hardware before you download, and no
          Kilo account is needed to use it.
        </p>

        <h2>Kilo Desktop vs Claude Code, Cursor and Codex</h2>
        <table>
          <thead>
            <tr><th></th><th>Kilo Desktop</th><th>Claude Code / Cursor / Codex</th></tr>
          </thead>
          <tbody>
            <tr><td>Agents at once</td><td>Several sessions in parallel, each in its own worktree, tracked on a kanban board</td><td>One agent, one conversation per session by design</td></tr>
            <tr><td>Model choice</td><td>500+ models from every major lab plus open-weight options, switchable per task</td><td>One vendor’s models (Claude, GPT, or Cursor’s own mix)</td></tr>
            <tr><td>Local models</td><td>Built-in local model server, GGUF on your hardware, no account needed</td><td>Not the product — cloud models only</td></tr>
            <tr><td>Data work</td><td>Live Jupyter notebooks the agent edits, conda environments, 19,000+ vetted packages</td><td>Code-focused; notebooks are not part of the pitch</td></tr>
            <tr><td>How you pay</td><td>Free platform; model usage at provider rates, no markup; 5% card fee on credits</td><td>Paid subscription, then usage inside the plan’s limits</td></tr>
            <tr><td>What it does not claim</td><td>No better model — the same model does the same work here as anywhere else</td><td>Each claims its own model and workflow edge</td></tr>
          </tbody>
        </table>
        <p>
          The honest framing is that Kilo Desktop is a bet on orchestration
          over model quality. If your bottleneck is one agent doing one thing
          at a time, or one subscription deciding which models you may use,
          the parallel sessions, worktrees and 500-model picker are the
          whole argument. If your bottleneck is the model itself — a hard
          reasoning problem, a subtle bug — switching tools does not change
          the model, and neither does this page claim otherwise. The other
          honest caveat is maturity: the desktop app was still labelled beta
          in third-party coverage in late November, a few weeks after GA, so
          expect rough edges that the VS Code extension — Kilo’s original,
          most-used surface — has already had shaken out of it.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>You juggle several agents at once</strong> — one refactoring, one debugging, one prototyping. The sessions, worktrees and board are built for exactly that day, and the one-window layout is the difference between managing it and drowning in tabs.</li>
          <li><strong>You want model choice without a second subscription</strong> — a powerful model to plan, a cheap one for small fixes, a local one for code that should never leave your machine. Free platform plus provider-rate usage is the cheapest way to keep all three options open.</li>
          <li><strong>Your work mixes code and data</strong> — notebooks, datasets, conda environments. Kilo Desktop is the only tool on this page that treats the notebook as a first-class surface the agent edits directly.</li>
          <li><strong>Not for:</strong> anyone happy with one agent and one model on a subscription (Claude Code or Cursor already solve that well); anyone who wants a managed, zero-setup cloud agent; or anyone who needs the desktop app to be as polished as the extension on day one — it went GA on 17 November, and the beta label was still showing in coverage weeks later.</li>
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
          <li>Kilo (dev.to), “Kilo Desktop Is Generally Available” (published 17 November 2026, read 11 December 2026): GA announcement — several agents at once across more than one repository, notebooks in the same app, 500+ models including ones on your own machine, conda environment management; sessions with Working / Requires approval / Requires input / Unread states, Workspace Board, isolated git worktrees, workspaces spanning folders, Plan / Code / Ask / Debug agents, sub-agents in parallel, Changes pane, built-in browser, Commit, push &amp; PR in one click, Revert to here checkpoints, Review first and High autonomy approval modes, Auto Efficient routing against KiloBench, BYOK and Bedrock, Local Model Server with GGUF models, live Jupyter notebooks, Kilo Marketplace skills / MCP / custom agents.</li>
          <li>Kilo blog, “Kilo Desktop 1.0.1: What’s New Three Weeks After GA” (read 11 December 2026): “Kilo Desktop went generally available on November 17. Version 1.0.1 came out on December 7, and today it’s on Product Hunt.” 1.0.1 adds chat forks, a context-usage indicator and full-window reading for chats and plans.</li>
          <li>Product Hunt, “Kilo Desktop — Run coding agents side by side in one window” (launched 10 December 2026): the launch listing and tagline. No rank is stated here: trackers disagreed while voting was still open (Launchfold’s daily list put it first; OrangeBot’s daily snapshot put it fifth; Product Hunt’s own weekly best-of for 7–13 December lists it third), and upvote tallies reported by trackers ranged from about 256 to 348 during the day, so no final vote count is asserted.</li>
          <li>kilo.ai/pricing (read 11 December 2026): platform free for individuals, Teams $15 per user per month, Enterprise custom; provider rates with no inference markup; 5% processing fee on card purchases of credits including top-ups and Kilo Pass, $20 of credits costs $21, excluded for seat subscriptions and non-card payments; Kilo Pass optional subscription converting 1:1 into credits plus bonus credits up to 50%; cloud compute Code Review $0.33 an hour, Cloud Agent $0.60 small / $1.20 standard an hour, billed per second, $5 balance to start a container.</li>
          <li>Anaconda blog, “Kilo Desktop: Code Faster and Explore Further with AI” (read 11 December 2026): “Kilo Desktop by Anaconda is now generally available”; 500+ models including OpenAI GPT, Anthropic Claude, Google Gemini and open-weight options such as NVIDIA Nemotron and Moonshot Kimi; Kilo Teams adds centralised billing, shared agents and provider keys, and usage analytics.</li>
          <li>GitHub, Kilo-Org/kilo-desktop (read 11 December 2026): public repository, TypeScript, Electron and React, “every feature, the shell included, is a plugin”; description matches the launch tagline and the 500+ models / 19,000 vetted packages figures.</li>
          <li>Daily keyword-mining report, 11 December 2026: Kilo Desktop Top1 — Product Hunt 10 December launch, GA 17 November, v1.0.1 7 December; competition low (estimate — no direct SERP re-check was done in this run, Google direct reads are blocked by the /sorry wall); paid verification weak (500+ models at provider rates, 5% card fee on credits); the report’s rank claim was not repeated here because its own sources conflicted.</li>
          <li>Unconfirmed and deliberately not asserted here: a final Product Hunt vote count or day rank (trackers conflict — see the Product Hunt source note); whether Kilo Desktop itself is MIT-licensed like the VS Code extension (one third-party report says the Desktop repository ships under the source-available OCVSAL 1.0 licence, which is not the same as MIT — not verified against the repository licence file in this run); the “5M+ Kilo Coders” and “10T+ tokens a month” figures (Kilo’s own claims, not independently measured); KiloBench scores for specific models (the benchmark exists; no per-model numbers are asserted here).</li>
        </ul>
        <p><em>Data checked: 2026-12-11. Pricing and quotas change — re-check kilo.ai/pricing before signing up.</em></p>

        <h2>Related tools</h2>
        <p>
          If the local-model half of Kilo Desktop is what interests you —
          running a big model on hardware you already own — read the{' '}
          <Link href="/magnitude">Magnitude guide</Link> (a free,
          open-source inference engine that streams experts from NVMe) or
          the <Link href="/strata">Strata guide</Link> (a 125B model on a
          gaming PC, one-click install). And if the appeal is switching
          coding agents rather than running several at once, read the{' '}
          <Link href="/claude-code-to-pi">Claude Code to Pi switch guide</Link>{' '}
          — a single-agent terminal harness with a 200-token system prompt,
          and the trade-offs of leaving Claude Code behind.
        </p>
      </div>
    </div>
  );
}
