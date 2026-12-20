import GuideFinder from '@/components/guide-finder';
import Link from 'next/link';
import { TokenCostCalculator } from '@/components/calculators';

type ToolIcon = 'context' | 'cost' | 'mcp' | 'validator' | 'setup';

function ToolIcon({ kind }: { kind: ToolIcon }) {
  const common = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (kind === 'context') {
    return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="7" y1="14" x2="13" y2="14" /><line x1="7" y1="17" x2="10" y2="17" /></svg>;
  }
  if (kind === 'cost') {
    return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 6.5v11" /><path d="M15.5 9.2c-.6-1-1.9-1.5-3.5-1.5-1.9 0-3.2.9-3.2 2.2 0 2.9 7 1.4 7 4.1 0 1.3-1.5 2.3-3.8 2.3-1.7 0-3-.6-3.6-1.6" /></svg>;
  }
  if (kind === 'mcp') {
    return <svg {...common}><circle cx="6" cy="6" r="2.5" /><circle cx="18" cy="6" r="2.5" /><circle cx="12" cy="18" r="2.5" /><line x1="8" y1="7.5" x2="10.5" y2="15.8" /><line x1="16" y1="7.5" x2="13.5" y2="15.8" /><line x1="8.5" y1="6" x2="15.5" y2="6" /></svg>;
  }
  if (kind === 'validator') {
    return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8.5 8.5l1.5 1.5 3-3" /><line x1="8.5" y1="13" x2="15.5" y2="13" /><line x1="8.5" y1="16.5" x2="13.5" y2="16.5" /></svg>;
  }
  return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z" /></svg>;
}

const tools: { href: string; title: string; text: string; when: string; example: string; icon: ToolIcon }[] = [
  { href: '/mcp-server-context-window-cost', title: 'MCP Server Context Window Cost', text: 'Toggle 15 measured MCP servers or paste tools/list JSON to see context window & monthly dollar tax.', when: 'Before you enable another MCP server, see what its tool list does to your context and your bill.', example: 'Toggle servers on and off and watch the context and monthly cost move.', icon: 'mcp' },
  { href: '/ai-agent-cost-calculator', title: 'AI Agent Cost Calculator', text: 'Estimate multi-turn compounding agent loop spend with prompt caching and MCP overhead.', when: 'Before a long multi-turn run, price the whole loop — not just one call.', example: 'Turns, caching and MCP overhead compounded into one loop estimate.', icon: 'cost' },
  { href: '/context-window-calculator', title: 'Context Window Calculator', text: 'Estimate prompt and history usage against a model context limit.', when: 'Before a long agent run, check whether your prompt and history still fit.', example: '128k window, 32k used — 25% used, 96,000 tokens left.', icon: 'context' },
  { href: '/ai-token-cost-calculator', title: 'AI Token Cost Calculator', text: 'Estimate per-call, daily, and monthly LLM spending from your own token counts and prices.', when: 'Before you pick a model or a plan, price a typical call first.', example: '10,000 input + 2,000 output tokens — $0.03 per call.', icon: 'cost' },
  { href: '/mcp-token-calculator', title: 'MCP Tool Budget Calculator', text: 'Estimate tool schema and response tokens before they crowd your context.', when: 'Before you add another MCP server, count what its tools will cost in context.', example: '8 tools, 50 calls a day — 62,000 tokens a day.', icon: 'mcp' },
  { href: '/agents-md-validator', title: 'AGENTS.md Validator', text: 'Check whether an AGENTS.md, CLAUDE.md, or Codex instruction file covers the essentials.', when: 'Before an agent starts work in a new repo, check its instruction file for gaps.', example: 'Paste a file to see a 0–8 completeness score.', icon: 'validator' },
  { href: '/ai-coding-agent-setup', title: 'AI Coding Agent Setup', text: 'A checklist for troubleshooting agent, MCP, browser, PATH, and permissions setup.', when: 'When an agent, MCP server, or browser connector is installed but not working.', example: '6 steps, tick them off — progress saves in your browser.', icon: 'setup' },
];

const guideGroups: { heading: string; guides: { href: string; title: string; text: string }[] }[] = [
  {
    heading: 'Start here',
    guides: [
      { href: '/ai-token-usage-guide', title: 'AI token usage guide', text: 'New to token math? Start here.' },
      { href: '/agents-md-guide', title: 'AGENTS.md guide', text: 'What a good AGENTS.md file looks like, section by section.' },
    ],
  },
  {
    heading: 'Cost & context',
    guides: [
      { href: '/claude-code-agent-summary-cost', title: 'agent_summary cost calculator', text: 'What Claude Code background agents cost to run.' },
      { href: '/muse-ember-vs-haiku', title: 'Muse Ember vs Haiku 5.5 cost per task', text: 'Same token price, about a third of the cost per task.' },
      { href: '/gemini-decisions-api', title: 'Gemini Decisions API guide', text: 'A decision-only endpoint: 1,000 yes/no, choice, or rubric questions in one pass.' },
      { href: '/gemini-4-hydrogen', title: 'Gemini 4 Hydrogen guide', text: 'Google’s fast Gemini 4 model, plus the Antigravity Orchestrator that pairs it with Carbon.' },
      { href: '/perplexity-decider-v1-3', title: 'Perplexity Decider v1.3 guide', text: 'A decision model that also extracts text spans, with Locate extraction.' },
      { href: '/gpt-6-3-astra', title: 'GPT-6.3 Astra pricing calculator', text: 'Pricing a flagship model? $8/$40 per million tokens, $16/$60 over 272K input, plus persistent mode budgeting.' },
      { href: '/deepseek-v4-1-flash-1214', title: 'DeepSeek V4.1 Flash 1214 pricing calculator', text: 'Open-weight computer-use model at $0.15/$0.60 per million off-peak — peak hours and cache hits decide the bill.' },
      { href: '/gemini-decision-2', title: 'Gemini Decision 2 pricing calculator', text: 'Judge model at $0.10 per million input, $0 output — 1,000 questions on one shared input, thresholds need recalibrating.' },
      { href: '/muse-video-2', title: 'Muse Video 2 cost calculator', text: 'Meta video at $0.08/sec out and $0.08/sec in — edits bill double; Image 2 frames are $0.01 each.' },
      { href: '/mistral-5-flash-nano', title: 'Mistral 5 Flash & Nano pricing calculator', text: 'Open-weight previews at $0.21/$0.60 and $0.105/$0.30 per million — Nano is exactly half of Flash.' },
      { href: '/gemini-helium', title: 'Gemini Helium pricing calculator', text: 'Same $1.50/$7.50 list price as Hydrogen — the saving, if any, is fewer output tokens per task.' },
      { href: '/perplexity-for-engineering', title: 'Perplexity Engineering credits calculator', text: 'Coding agent on Computer credits at 100 = $1 — Pro has no monthly credits, Max includes 10,000.' },
    ],
  },
  {
    heading: 'Security checks',
    guides: [
      { href: '/scan-agent-skill-before-installing', title: 'Review a skill before installation', text: 'Check what a skill reads, writes and sends before granting it access.' },
      { href: '/claude-code-cursor-backdoor-check', title: 'Cursor backdoor self-check', text: 'Check a Claude Code install that came from Cursor.' },
      { href: '/claude-code-email-leak-check', title: 'Claude Code email leak check', text: 'Check Claude Code 2.1.317 or later — the fix is partial and 8 bypasses were found.' },
      { href: '/claude-code-secret-leak-check', title: 'Secret leak self-check', text: 'Clicked “Don’t ask again” in Claude Code on a command with a password? Check it here.' },
      { href: '/sshhole-check', title: 'sshhole self-check', text: 'Running OpenSSH on musl Linux without PAM? Five conditions decide whether your server is exposed.' },
      { href: '/windows-11-coding-agent-telemetry', title: 'Windows 11 coding agent telemetry guide', text: 'Which agents are recorded on Windows 11, and how to opt out.' },
      { href: '/graypass', title: 'GrayPass guide', text: 'A Brainprint check before an agent moves money or changes settings.' },
    ],
  },
  {
    heading: 'Switching & setup',
    guides: [
      { href: '/claude-code-to-pi', title: 'Claude Code to Pi switch guide', text: 'Thinking of ditching Claude Code for Pi after the ‘Goodbye Claude’ post? Read this first.' },
      { href: '/beacon-agent-memory', title: 'Beacon agent memory guide', text: 'Agent memory when switching between Claude Code, Codex and Cursor.' },
      { href: '/postman-codex-claude-check', title: 'Postman auto-install check', text: 'Opened Postman desktop recently? Check for an auto-install.' },
      { href: '/nod-by-n8n', title: 'Nod by n8n setup guide', text: 'A personal agent that runs on your own machine: a private VM with 200+ connections.' },
      { href: '/libghostty-1-0', title: 'Libghostty 1.0 adoption guide', text: 'Embedding a terminal in your own app? Read this first.' },
      { href: '/modern-web-guidance', title: 'Modern Web Guidance 1.0 install and audit guide', text: 'Teach your coding agent modern web patterns — 1.0 adds a codebase audit.' },
      { href: '/shadcn-improve', title: 'shadcn improve guide', text: 'A second opinion on your codebase: audit with the best model, execute with a cheap one.' },
      { href: '/aws-emulator', title: 'AWS Emulator guide', text: 'Test AWS code without an AWS bill — local testing, and where it stops matching the cloud.' },
      { href: '/jev-hybrid-routing', title: 'Jev + Opus hybrid routing guide', text: 'Routing agent decisions between models.' },
    ],
  },
  {
    heading: 'New tools',
    guides: [
      { href: '/bifura', title: 'Bifura guide', text: 'A free Agent readiness score in under a minute, with a Fix Preview that rescores a sandbox copy.' },
      { href: '/skillland', title: 'Skillland guide', text: 'Grades 4,462 popular agent skills on four areas and 58 rules, with a free browser validator.' },
      { href: '/aeosome', title: 'AEOsome guide', text: 'Monitors whether ChatGPT and Google AI Mode recommend your products, and gives prioritized fixes.' },
      { href: '/returnmd', title: 'returnmd guide', text: 'A free MIT middleware that serves markdown to AI agents and shows who visited, with a 329-agent index.' },
      { href: '/wellows', title: 'Wellows 2.0 guide', text: 'A Citation Score, KIVA and OPTA agents — built to help ChatGPT and Google AI cite you, and keep citing you.' },
      { href: '/wiro-ai', title: 'Wiro AI guide', text: 'Give an AI agent its own computer in the cloud: a private pod per agent, with ready-made agents.' },
      { href: '/propello', title: 'Propello guide', text: 'Turns your existing AI subscription into a Lovable-style app builder.' },
      { href: '/raea', title: 'Raea guide', text: 'A free GPU-native render engine for React and TypeScript, no account needed.' },
      { href: '/rakazo', title: 'Rakazo guide', text: 'A Grok Bot-style teammate you host yourself: open source and self-hosted.' },
      { href: '/rankhog', title: 'Rankhog guide', text: 'Radar finds buyers asking for your product, and Claude Code drafts the reply via MCP.' },
      { href: '/hiringnow', title: 'HiringNow guide', text: 'An AI job agent that finds roles before the big boards and applies only with your approval.' },
      { href: '/strata', title: 'Strata guide', text: 'Run a 125B model on the gaming PC you already own — one-click install for NVIDIA, AMD, Intel and Apple hardware, free and open source.' },
      { href: '/magnitude', title: 'Magnitude guide', text: 'A free, open-source inference engine that streams experts from NVMe, with one-click connect for Claude Code, Codex and Pi.' },
      { href: '/lenz', title: 'Lenz guide', text: 'Fact-checks figures, dates and citations inside ChatGPT and Claude, free for 60 checks a month.' },
      { href: '/kilo-desktop', title: 'Kilo Desktop guide', text: 'Parallel agents in isolated git worktrees, 500+ models at provider rates, and live notebooks, free for individuals.' },
      { href: '/tabifai', title: 'Tabifai guide', text: 'Self-healing AI scrapers from $49 a month, with a credits calculator and an honest vs Apify / Firecrawl breakdown.' },
      { href: '/sitepeel', title: 'Sitepeel guide', text: 'Measures any website into a DESIGN.md and clone prompt your agent can follow — six extension tools free for good, lifetime access instead of a subscription.' },
    ],
  },
];

const guideCount = guideGroups.reduce((count, group) => count + group.guides.length, 0);

export default function Home() {
  return (
    <>
      <section className="hero hero-compact">
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">Free browser-based AI developer tools</p>
            <h1>How much will your AI agent cost — and how much context is left?</h1>
            <p className="hero-copy">Work out what each call costs in tokens, how much of your context window is still free, and how much of it your MCP tools will eat — before you run the agent.</p>
            <p className="hero-example"><strong>Example:</strong> 10,000 input + 2,000 output tokens at $1.50 / $7.50 per 1M = <strong>$0.03 per call</strong>. Try it with your own numbers in the calculator.</p>
            <div className="hero-actions">
              <Link className="button" href="#find-guide">Search guides</Link>
              <Link className="button primary" href="#tools">See the 7 tools</Link>
              <a className="button secondary" href="https://github.com/bkrcq/agent-tools" target="_blank" rel="noreferrer">View on GitHub</a>
            </div>
            <p className="hero-note">No login. No source code upload. Every number stays in your browser.</p>
          </div>
          <div className="hero-calculator">
            <p className="eyebrow">Try it now — token cost</p>
            <TokenCostCalculator />
          </div>
        </div>
      </section>

      <section className="stats-strip" aria-label="Site at a glance">
        <div className="shell stats-inner">
          <div><strong>7</strong><span>free tools</span></div>
          <div><strong>{guideCount}</strong><span>guides &amp; checks</span></div>
          <div><strong>$0</strong><span>no signup</span></div>
          <div><strong>100%</strong><span>in-browser</span></div>
        </div>
      </section>

      <section className="shell section tools-section" id="tools">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Start here</p>
            <h2>Seven focused tools</h2>
          </div>
          <p className="muted">Use the numbers as estimates and verify provider pricing before purchasing.</p>
        </div>
        <div className="tool-grid">
          {tools.map((tool) => (
            <Link className="tool-card" href={tool.href} key={tool.href}>
              <div className="tool-icon" aria-hidden="true"><ToolIcon kind={tool.icon} /></div>
              <h3>{tool.title}</h3>
              <p>{tool.text}</p>
              <p className="tool-when"><strong>When to use it:</strong> {tool.when}</p>
              <p className="tool-example"><strong>Example:</strong> {tool.example}</p>
              <span>Open tool →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell section" id="guides">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Why this site</p>
            <h2>Make agent trade-offs visible.</h2>
          </div>
        </div>
        <p className="lead">Context limits, tool schemas, output size, and model prices are easy to underestimate. These tools keep the calculation transparent and local in your browser.</p>
        <div className="mini-list why-list">
          <div><strong>Privacy first</strong><span>Calculations run in your browser.</span></div>
          <div><strong>Editable assumptions</strong><span>Change token counts and prices yourself.</span></div>
          <div><strong>Developer focused</strong><span>Built for practical planning, not hype.</span></div>
        </div>
        <div className="section-heading guides-heading">
          <div>
            <p className="eyebrow">Guides &amp; checks</p>
            <h2>{guideCount} guides and self-checks</h2>
          </div>
          <p className="muted">Short reads and checks for the problems developers hit when running coding agents.</p>
        </div>
        <GuideFinder groups={guideGroups} />
      </section>
    </>
  );
}
