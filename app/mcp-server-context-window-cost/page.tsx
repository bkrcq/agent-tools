import type { Metadata } from 'next';
import Link from 'next/link';
import { McpContextWindowCostCalculator } from '@/components/advanced-calculators';

export const metadata: Metadata = {
  title: 'MCP Server Context Window Cost Calculator — Measure Tool Schema Token Tax',
  description:
    'Calculate how much of your context window and monthly LLM bill MCP servers consume. Toggle 15 measured MCP server footprints or paste tools/list JSON locally.',
  alternates: { canonical: '/mcp-server-context-window-cost/' },
};

const faqs = [
  {
    q: 'Why do MCP servers consume context window tokens even when no tool is called?',
    a: 'Every connected MCP server injects its full tools/list JSON schema (tool names, descriptions, and input parameter definitions) into the prompt prefix on every LLM turn so the model knows what tools exist. Connecting three or four large servers can silently consume 25,000 to 70,000 tokens before your first prompt.',
  },
  {
    q: 'How many tokens do popular MCP servers actually cost?',
    a: 'Published o200k_base measurements (such as the tooltax benchmark and 106-server community audits) range from 237 tokens for lightweight single-tool servers like Fetch up to 3,423 tokens for Playwright, 6,375 tokens for MongoDB, 16,818 tokens for Firecrawl, 17,430 tokens for Notion, and over 54,000 tokens for full remote GitHub toolsets.',
  },
  {
    q: 'Does prompt caching eliminate MCP server context window cost?',
    a: 'Prompt caching cuts the per-token dollar price on turns 2 and above (often by 75% to 90% when the tool list stays static), but it does not give back the context window capacity. Those schema tokens still count against your 128K or 200K limit and still compete for model attention when routing across 30+ tools.',
  },
  {
    q: 'How do I reduce MCP server context window overhead?',
    a: 'Disable unused MCP servers per workspace, filter multi-dozen-tool servers down to the 3 to 5 endpoints you actually invoke, or replace rarely used MCP servers with lazy-loaded agent skills or CLI commands that load full instructions only when triggered.',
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
      <p className="eyebrow">Free browser-based MCP audit tool</p>
      <h1>MCP Server Context Window Cost</h1>
      <p className="lead">
        Measure how many context window tokens and monthly API dollars your connected MCP servers spend before your coding agent reads a single file.
      </p>

      <div className="prose">
        <p>
          Connecting Model Context Protocol (MCP) servers feels free until a 200,000-token context window starts compacting early or tool-routing accuracy drops. Because an LLM must see every active tool&apos;s JSON schema on every turn, a typical developer stack (docs lookup + filesystem + browser + Notion or GitHub) can burn <strong>23,000 to 75,000+ tokens upfront</strong>. Toggle your active servers below — or paste your own <code>tools/list</code> payload — to calculate your real context tax and compare cached vs lazy-loaded costs.
        </p>
      </div>

      <McpContextWindowCostCalculator />

      <div className="prose">
        <h2>Measured MCP server token footprints (reference table)</h2>
        <p>
          The presets in the calculator draw from reproducible <code>o200k_base</code> schema measurements (<code>tooltax</code> 20-server benchmark and community 106-server audits). Actual counts vary slightly by tokenizer and server version:
        </p>
        <table>
          <thead>
            <tr>
              <th>MCP Server</th>
              <th>Registered Tools</th>
              <th>Upfront Schema Tokens</th>
              <th>Share of 200K Window</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Fetch / Time (official)</td><td>1–2</td><td>~237</td><td>0.1%</td></tr>
            <tr><td>Sequential Thinking / Context7</td><td>1–2</td><td>953–977</td><td>0.5%</td></tr>
            <tr><td>Git / Tavily / Memory</td><td>5–12</td><td>1,129–2,028</td><td>0.6%–1.0%</td></tr>
            <tr><td>Filesystem / Playwright (Microsoft)</td><td>14–24</td><td>2,383–3,423</td><td>1.2%–1.7%</td></tr>
            <tr><td>Kubernetes / MongoDB</td><td>23–29</td><td>5,066–6,375</td><td>2.5%–3.2%</td></tr>
            <tr><td>Firecrawl / Notion</td><td>24–26</td><td>16,818–17,430</td><td>8.4%–8.7%</td></tr>
            <tr><td>GitHub Full Remote Toolset</td><td>80+</td><td>~54,622</td><td>27.3%</td></tr>
          </tbody>
        </table>

        <h2>Why 30–50+ active MCP tools hurt more than your wallet</h2>
        <ul>
          <li><strong>Context crowding:</strong> Every token occupied by unused tool schemas is a token unavailable for source files, test logs, and multi-turn diffs.</li>
          <li><strong>Tool-selection degradation:</strong> Empirical agent benchmarks consistently show tool-choice accuracy dropping once an agent must disambiguate among 30 to 50 overlapping tool descriptions.</li>
          <li><strong>Cache invalidation risk:</strong> Dynamic MCP servers that change tool lists mid-session invalidate prefix prompt caches, forcing full uncached input rates across the entire schema block.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Related agent calculators</h2>
        <p>
          Model full multi-turn loop compounding with the <Link href="/ai-agent-cost-calculator">AI Agent Cost Calculator</Link>, estimate response payload budgets with the <Link href="/mcp-token-calculator">MCP Tool Budget Calculator</Link>, check total prompt headroom in the <Link href="/context-window-calculator">Context Window Calculator</Link>, or audit third-party skills first via <Link href="/skillland">Skillland</Link>.
        </p>
      </div>
    </div>
  );
}
