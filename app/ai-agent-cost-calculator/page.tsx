import type { Metadata } from 'next';
import Link from 'next/link';
import { AiAgentCostCalculator } from '@/components/advanced-calculators';

export const metadata: Metadata = {
  title: 'AI Agent Cost Calculator — Multi-Turn Loop, Prompt Cache & MCP Spend',
  description:
    'Estimate real AI agent cost per run and per month. Accounts for multi-turn compounding context history, MCP schema overhead, input vs output pricing, and prompt caching.',
  alternates: { canonical: '/ai-agent-cost-calculator/' },
};

const faqs = [
  {
    q: 'Why do standard LLM token calculators underestimate AI agent costs?',
    a: 'Simple calculators multiply average tokens by number of calls. Real agents run in a multi-turn loop where every tool output and assistant thought is appended to history and re-sent on every subsequent turn, while system instructions and MCP tool schemas are billed on every single step.',
  },
  {
    q: 'How is multi-turn compounding input calculated?',
    a: 'If your agent starts with B base tokens (system prompt + MCP schemas + user task) and adds G tokens of tool output and reasoning history per turn across T turns, total input tokens equal T × B + G × T × (T − 1) / 2. An 8-turn agent run easily sends 3× to 5× more input tokens than a flat single-turn estimate predicts.',
  },
  {
    q: 'How much does prompt caching save on agent workloads?',
    a: 'Because the system prompt, MCP schemas, and prior turns form an identical prefix from turn 2 onward, providers that offer 75% to 90% cached-input discounts dramatically cut multi-turn input spend—provided your framework keeps the prefix deterministic and avoids injecting timestamps or dynamic tool lists at the top.',
  },
  {
    q: 'Is this AI agent cost calculator free?',
    a: 'Yes. Everything runs locally in your browser with no login or tracking. Edit any token count or per-million rate to match your official provider pricing page before committing to a production budget.',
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

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <p className="eyebrow">Free multi-turn agent budget planner</p>
      <h1>AI Agent Cost Calculator</h1>
      <p className="lead">
        Estimate per-run and monthly AI agent spend with realistic multi-turn context growth, separate input/output rates, MCP tool tax, and prefix prompt caching.
      </p>

      <div className="prose">
        <p>
          Budgeting an autonomous coding or workflow agent is fundamentally different from budgeting a one-shot chatbot. In an agentic loop, a single user task triggers 5 to 25 sequential LLM calls, re-sending system prompts, MCP tool schemas, and accumulating tool results on every turn. Use the calculator below to compare your <strong>true compounded cost per run</strong> against naive flat estimates and see how much prefix caching or hybrid model routing saves.
        </p>
      </div>

      <AiAgentCostCalculator />

      <div className="prose">
        <h2>The three hidden multipliers in AI agent bills</h2>
        <table>
          <thead>
            <tr>
              <th>Cost Driver</th>
              <th>What Naive Calculators Assume</th>
              <th>What Happens in Production Agents</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Multi-turn history growth</strong></td>
              <td>Flat input size per LLM call</td>
              <td>Turn 8 re-reads Turns 1–7 file reads, search results, and diffs (quadratic <code>T(T−1)/2</code> growth)</td>
            </tr>
            <tr>
              <td><strong>2. Fixed MCP &amp; system prefix</strong></td>
              <td>0 or 500-token system prompt</td>
              <td>5,000–30,000+ tokens of system rules and MCP schemas billed on every step of the loop</td>
            </tr>
            <tr>
              <td><strong>3. Input vs output price split</strong></td>
              <td>Single blended $/1K rate</td>
              <td>Output + reasoning tokens typically cost 3× to 5× more per token than uncached input</td>
            </tr>
          </tbody>
        </table>

        <h2>Four practical levers to cut agent cost per run</h2>
        <ul>
          <li><strong>Keep your prompt prefix cache-friendly:</strong> Never insert current timestamps or randomized tool ordering above your static instructions and MCP definitions.</li>
          <li><strong>Trim MCP server bloat:</strong> Measure your exact schema tax in the <Link href="/mcp-server-context-window-cost">MCP Server Context Window Cost Calculator</Link> and move rarely called integrations to on-demand skills.</li>
          <li><strong>Truncate noisy tool outputs:</strong> Cap shell logs, DOM dumps, and search payloads before appending them to conversation state so one 40K stack trace is not re-billed 10 times.</li>
          <li><strong>Route sub-steps to cheaper models:</strong> Pair a frontier planner with a fast execution or decision model (see <Link href="/jev-hybrid-routing">Jev + Opus hybrid routing</Link> and <Link href="/muse-ember-vs-haiku">Muse Ember vs Haiku task cost</Link>).</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Related tools</h2>
        <p>
          Audit tool definitions in the <Link href="/mcp-server-context-window-cost">MCP Server Context Window Cost Calculator</Link>, run quick single-call math in the <Link href="/ai-token-cost-calculator">AI Token Cost Calculator</Link>, check background summary overhead in <Link href="/claude-code-agent-summary-cost">Claude Code agent_summary cost</Link>, or read the <Link href="/ai-token-usage-guide">AI Token Usage Guide</Link>.
        </p>
      </div>
    </div>
  );
}
