'use client';

import { useMemo, useState } from 'react';

type McpPreset = {
  id: string;
  name: string;
  tools: number;
  tokens: number;
  source: string;
};

const MCP_PRESETS: McpPreset[] = [
  { id: 'fetch', name: 'Fetch (official)', tools: 1, tokens: 237, source: 'tooltax o200k_base benchmark' },
  { id: 'time', name: 'Time (official)', tools: 2, tokens: 237, source: 'tooltax o200k_base benchmark' },
  { id: 'seq-think', name: 'Sequential Thinking', tools: 1, tokens: 953, source: 'tooltax o200k_base benchmark' },
  { id: 'context7', name: 'Context7 Docs', tools: 2, tokens: 977, source: 'tooltax o200k_base benchmark' },
  { id: 'git', name: 'Git (12 tools)', tools: 12, tokens: 1129, source: 'tooltax o200k_base benchmark' },
  { id: 'tavily', name: 'Tavily Search', tools: 5, tokens: 1668, source: 'tooltax o200k_base benchmark' },
  { id: 'memory', name: 'Memory Knowledge Graph', tools: 9, tokens: 2028, source: 'tooltax o200k_base benchmark' },
  { id: 'filesystem', name: 'Filesystem (14 tools)', tools: 14, tokens: 2383, source: 'tooltax o200k_base benchmark' },
  { id: 'playwright', name: 'Playwright (Microsoft)', tools: 24, tokens: 3423, source: 'tooltax o200k_base benchmark' },
  { id: 'github-compact', name: 'GitHub (archived 26-tool)', tools: 26, tokens: 3588, source: 'tooltax o200k_base benchmark' },
  { id: 'k8s', name: 'Kubernetes (23 tools)', tools: 23, tokens: 5066, source: 'tooltax o200k_base benchmark' },
  { id: 'mongodb', name: 'MongoDB (29 tools)', tools: 29, tokens: 6375, source: 'tooltax o200k_base benchmark' },
  { id: 'firecrawl', name: 'Firecrawl (26 tools)', tools: 26, tokens: 16818, source: 'tooltax o200k_base benchmark' },
  { id: 'notion', name: 'Notion (24 tools)', tools: 24, tokens: 17430, source: 'tooltax o200k_base benchmark' },
  { id: 'github-remote', name: 'GitHub Official Full Server', tools: 80, tokens: 54622, source: '106-server community measurement' },
];

type RatePreset = {
  id: string;
  label: string;
  inputPerM: number;
  cachedInputPerM: number;
  outputPerM: number;
  contextWindow: number;
};

const RATE_PRESETS: RatePreset[] = [
  { id: 'mid-coding', label: 'Mid-tier coding ($3.00 in / $0.30 cached / $15.00 out, 200K ctx)', inputPerM: 3.0, cachedInputPerM: 0.3, outputPerM: 15.0, contextWindow: 200000 },
  { id: 'fast-1m', label: 'Fast large-window ($1.50 in / $0.38 cached / $7.50 out, 1M ctx)', inputPerM: 1.5, cachedInputPerM: 0.38, outputPerM: 7.5, contextWindow: 1000000 },
  { id: 'frontier', label: 'Frontier flagship ($5.00 in / $0.50 cached / $25.00 out, 200K ctx)', inputPerM: 5.0, cachedInputPerM: 0.5, outputPerM: 25.0, contextWindow: 200000 },
  { id: 'budget', label: 'Budget / light ($0.28 in / $0.07 cached / $1.10 out, 128K ctx)', inputPerM: 0.28, cachedInputPerM: 0.07, outputPerM: 1.1, contextWindow: 128000 },
];

function money(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value);
}

export function McpContextWindowCostCalculator() {
  const [selectedIds, setSelectedIds] = useState<string[]>(['context7', 'filesystem', 'playwright', 'notion']);
  const [customJson, setCustomJson] = useState('');
  const [contextWindow, setContextWindow] = useState(200000);
  const [turnsPerSession, setTurnsPerSession] = useState(15);
  const [sessionsPerDay, setSessionsPerDay] = useState(20);
  const [inputRate, setInputRate] = useState(3.0);
  const [cachedRate, setCachedRate] = useState(0.3);
  const [cacheHitPercent, setCacheHitPercent] = useState(80);
  const [copied, setCopied] = useState(false);

  const customStats = useMemo(() => {
    const trimmed = customJson.trim();
    if (!trimmed) return { tokens: 0, tools: 0 };
    const estTokens = Math.ceil(trimmed.length / 3.7);
    let toolCount = 1;
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) toolCount = parsed.length;
      else if (parsed && Array.isArray(parsed.tools)) toolCount = parsed.tools.length;
    } catch {
      const matches = trimmed.match(/"inputSchema"\s*:/g);
      if (matches && matches.length > 0) toolCount = matches.length;
    }
    return { tokens: estTokens, tools: toolCount };
  }, [customJson]);

  const calc = useMemo(() => {
    const active = MCP_PRESETS.filter((p) => selectedIds.includes(p.id));
    const presetTokens = active.reduce((sum, p) => sum + p.tokens, 0);
    const presetTools = active.reduce((sum, p) => sum + p.tools, 0);
    const schemaTokens = presetTokens + customStats.tokens;
    const totalTools = presetTools + customStats.tools;

    const windowPct = Math.min(100, (schemaTokens / Math.max(contextWindow, 1)) * 100);
    const remainingWindow = Math.max(0, contextWindow - schemaTokens);

    const hitRatio = Math.min(100, Math.max(0, cacheHitPercent)) / 100;
    const uncachedSessionCost = (schemaTokens * turnsPerSession / 1_000_000) * inputRate;
    const firstTurnCost = (schemaTokens / 1_000_000) * inputRate;
    const followTurns = Math.max(0, turnsPerSession - 1);
    const blendedFollowRate = hitRatio * cachedRate + (1 - hitRatio) * inputRate;
    const cachedSessionCost = turnsPerSession === 0 ? 0 : firstTurnCost + (schemaTokens * followTurns / 1_000_000) * blendedFollowRate;

    const monthlyUncached = uncachedSessionCost * sessionsPerDay * 30;
    const monthlyCached = cachedSessionCost * sessionsPerDay * 30;

    // Lazy-loaded skills / CLI alternative (~120 tokens compact index per server until invoked)
    const lazyIndexTokens = (active.length + (customStats.tokens > 0 ? 1 : 0)) * 120;
    const lazyMonthlyCached = ((lazyIndexTokens * turnsPerSession / 1_000_000) * blendedFollowRate) * sessionsPerDay * 30;
    const monthlySavedViaLazy = Math.max(0, monthlyCached - lazyMonthlyCached);

    const accuracyStatus =
      totalTools > 50
        ? 'High tool-crowding (>50 tools)'
        : totalTools > 30
          ? 'Watch routing (>30 tools)'
          : 'Healthy (<30 tools)';

    return {
      active,
      schemaTokens,
      totalTools,
      windowPct,
      remainingWindow,
      uncachedSessionCost,
      cachedSessionCost,
      monthlyUncached,
      monthlyCached,
      lazyIndexTokens,
      monthlySavedViaLazy,
      accuracyStatus,
    };
  }, [selectedIds, customStats, contextWindow, turnsPerSession, sessionsPerDay, inputRate, cachedRate, cacheHitPercent]);

  function togglePreset(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setCopied(false);
  }

  function applyRatePreset(presetId: string) {
    const found = RATE_PRESETS.find((r) => r.id === presetId);
    if (!found) return;
    setInputRate(found.inputPerM);
    setCachedRate(found.cachedInputPerM);
    setContextWindow(found.contextWindow);
  }

  async function copyAudit() {
    const serverNames = calc.active.map((p) => `${p.name} (${p.tokens.toLocaleString()} tok)`).join(', ') || 'None';
    const md = [
      '### MCP Server Context Window Cost Audit',
      `- **Active MCP servers:** ${serverNames}${customStats.tokens ? ` + Custom JSON (${customStats.tokens.toLocaleString()} tok)` : ''}`,
      `- **Upfront schema footprint:** ${calc.schemaTokens.toLocaleString()} tokens (${calc.windowPct.toFixed(1)}% of ${contextWindow.toLocaleString()} context window) across ${calc.totalTools} tools`,
      `- **Tool routing status:** ${calc.accuracyStatus}`,
      `- **Schema tax per ${turnsPerSession}-turn session:** ${money(calc.cachedSessionCost)} with ${cacheHitPercent}% cache hit (${money(calc.uncachedSessionCost)} uncached)`,
      `- **30-day schema overhead (${sessionsPerDay} sessions/day):** ${money(calc.monthlyCached)} cached / ${money(calc.monthlyUncached)} uncached`,
      `- **Estimated savings with lazy-loaded skills / CLI:** ~${money(calc.monthlySavedViaLazy)}/month`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="card calculator">
      <h2>MCP Server Context Window Cost Calculator</h2>
      <p className="muted">
        Select measured MCP servers (or paste your own <code>tools/list</code> JSON) to see how much of your context window and monthly token bill disappears before your agent writes a single line of code.
      </p>

      <div style={{ margin: '18px 0 10px' }}>
        <span style={{ display: 'block', fontSize: '.88rem', fontWeight: 700, color: 'var(--muted)', marginBottom: '10px' }}>
          1. Toggle active MCP servers in your config (measured schema tokens)
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {MCP_PRESETS.map((p) => {
            const on = selectedIds.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePreset(p.id)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  font: 'inherit',
                  fontSize: '.84rem',
                  border: on ? '1px solid var(--accent)' : '1px solid var(--line)',
                  background: on ? 'rgba(125,211,252,.16)' : '#0d1527',
                  color: on ? 'var(--text)' : 'var(--muted)',
                }}
              >
                <strong>{on ? '✓ ' : '+ '}{p.name}</strong> · {p.tokens.toLocaleString()} tok
              </button>
            );
          })}
        </div>
      </div>

      <div className="field" style={{ marginTop: '16px' }}>
        <span>Quick-fill model rate &amp; context preset (editable below)</span>
        <select
          onChange={(e) => applyRatePreset(e.target.value)}
          defaultValue="mid-coding"
          style={{
            width: '100%',
            border: '1px solid var(--line)',
            borderRadius: '9px',
            background: '#0d1527',
            color: 'var(--text)',
            padding: '11px 12px',
            font: 'inherit',
          }}
        >
          {RATE_PRESETS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Model context window (tokens)</span>
          <input type="number" min="1000" value={contextWindow} onChange={(e) => setContextWindow(Number(e.target.value) || 1)} />
        </label>
        <label className="field">
          <span>LLM turns per coding session</span>
          <input type="number" min="1" value={turnsPerSession} onChange={(e) => setTurnsPerSession(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Coding sessions per day</span>
          <input type="number" min="1" value={sessionsPerDay} onChange={(e) => setSessionsPerDay(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Prompt cache hit rate on turns 2+ (%)</span>
          <input type="number" min="0" max="100" value={cacheHitPercent} onChange={(e) => setCacheHitPercent(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Uncached input price / 1M tokens ($)</span>
          <input type="number" min="0" step="0.01" value={inputRate} onChange={(e) => setInputRate(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Cached input price / 1M tokens ($)</span>
          <input type="number" min="0" step="0.01" value={cachedRate} onChange={(e) => setCachedRate(Number(e.target.value) || 0)} />
        </label>
      </div>

      <label className="field" style={{ marginBottom: '18px' }}>
        <span>Optional: paste custom MCP tools/list JSON to measure your own server locally (~3.7 chars/token)</span>
        <textarea
          value={customJson}
          onChange={(e) => setCustomJson(e.target.value)}
          placeholder='Paste {"tools": [{"name": "my_tool", "description": "...", "inputSchema": {...}}]} — stays 100% in your browser'
          style={{ minHeight: '96px' }}
        />
      </label>

      <div className="results">
        <div className="result">
          <span>Upfront MCP schema tax</span>
          <strong>{calc.schemaTokens.toLocaleString()} tok</strong>
        </div>
        <div className="result">
          <span>Context window consumed</span>
          <strong>{calc.windowPct.toFixed(1)}%</strong>
        </div>
        <div className="result">
          <span>Remaining window for code</span>
          <strong>{calc.remainingWindow.toLocaleString()} tok</strong>
        </div>
        <div className="result">
          <span>Active tools &amp; routing health</span>
          <strong>{calc.totalTools} · {calc.accuracyStatus}</strong>
        </div>
        <div className="result">
          <span>30-day schema cost (cached)</span>
          <strong>{money(calc.monthlyCached)}</strong>
        </div>
        <div className="result">
          <span>30-day schema cost (uncached)</span>
          <strong>{money(calc.monthlyUncached)}</strong>
        </div>
      </div>

      <div className="progress" aria-label="Context window saturation bar">
        <span style={{ width: `${calc.windowPct}%` }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
        <p className="note" style={{ margin: 0 }}>
          Switching heavy servers to lazy-loaded skills/CLI (~{calc.lazyIndexTokens.toLocaleString()} index tokens) would save ~<strong>{money(calc.monthlySavedViaLazy)}/mo</strong> even with {cacheHitPercent}% caching.
        </p>
        <button type="button" className="button secondary" onClick={copyAudit}>
          {copied ? 'Copied Markdown Audit ✓' : 'Copy Markdown Audit'}
        </button>
      </div>
    </section>
  );
}

export function AiAgentCostCalculator() {
  const [runsPerMonth, setRunsPerMonth] = useState(1500);
  const [turnsPerRun, setTurnsPerRun] = useState(8);
  const [systemAndMcpTokens, setSystemAndMcpTokens] = useState(6500);
  const [initialTaskTokens, setInitialTaskTokens] = useState(2500);
  const [contextGrowthPerTurn, setContextGrowthPerTurn] = useState(1800);
  const [outputTokensPerTurn, setOutputTokensPerTurn] = useState(700);
  const [cacheHitPercent, setCacheHitPercent] = useState(75);
  const [inputRate, setInputRate] = useState(3.0);
  const [cachedRate, setCachedRate] = useState(0.3);
  const [outputRate, setOutputRate] = useState(15.0);
  const [copied, setCopied] = useState(false);

  const metrics = useMemo(() => {
    const T = Math.max(1, Math.round(turnsPerRun));
    const basePrompt = systemAndMcpTokens + initialTaskTokens;
    // Turn k (0-indexed, k = 0..T-1) sends basePrompt + k * contextGrowthPerTurn input tokens
    const compoundedInputPerRun = T * basePrompt + (contextGrowthPerTurn * T * (T - 1)) / 2;
    const peakFinalTurnInput = basePrompt + (T - 1) * contextGrowthPerTurn;
    const totalOutputPerRun = T * outputTokensPerTurn;

    // Naive flat calculators assume every turn only sends basePrompt + contextGrowthPerTurn once
    const naiveFlatInputPerRun = T * (initialTaskTokens + contextGrowthPerTurn);

    // Prompt caching applies to repeated prefix tokens on turns 2..T
    const uncachedFirstTurnTokens = basePrompt;
    const potentiallyCachedPrefixTokens = Math.max(0, compoundedInputPerRun - uncachedFirstTurnTokens - T * contextGrowthPerTurn);
    const freshTurnDeltaTokens = T * contextGrowthPerTurn;

    const hit = Math.min(100, Math.max(0, cacheHitPercent)) / 100;
    const cachedTokens = potentiallyCachedPrefixTokens * hit;
    const uncachedInputTokens = compoundedInputPerRun - cachedTokens;

    const inputCostPerRun = (uncachedInputTokens / 1_000_000) * inputRate + (cachedTokens / 1_000_000) * cachedRate;
    const uncachedInputCostPerRun = (compoundedInputPerRun / 1_000_000) * inputRate;
    const outputCostPerRun = (totalOutputPerRun / 1_000_000) * outputRate;

    const totalPerRun = inputCostPerRun + outputCostPerRun;
    const totalPerRunNoCache = uncachedInputCostPerRun + outputCostPerRun;
    const naivePerRun = (naiveFlatInputPerRun / 1_000_000) * inputRate + outputCostPerRun;

    const monthlyBill = totalPerRun * runsPerMonth;
    const monthlyNoCache = totalPerRunNoCache * runsPerMonth;
    const monthlyNaiveEstimate = naivePerRun * runsPerMonth;
    const flatUnderestimateRatio = naivePerRun > 0 ? totalPerRunNoCache / naivePerRun : 1;

    return {
      T,
      compoundedInputPerRun,
      peakFinalTurnInput,
      totalOutputPerRun,
      freshTurnDeltaTokens,
      totalPerRun,
      totalPerRunNoCache,
      monthlyBill,
      monthlyNoCache,
      monthlyNaiveEstimate,
      flatUnderestimateRatio,
    };
  }, [
    runsPerMonth,
    turnsPerRun,
    systemAndMcpTokens,
    initialTaskTokens,
    contextGrowthPerTurn,
    outputTokensPerTurn,
    cacheHitPercent,
    inputRate,
    cachedRate,
    outputRate,
  ]);

  function applyPreset(presetId: string) {
    const found = RATE_PRESETS.find((r) => r.id === presetId);
    if (!found) return;
    setInputRate(found.inputPerM);
    setCachedRate(found.cachedInputPerM);
    setOutputRate(found.outputPerM);
  }

  async function copyBudget() {
    const md = [
      '### Multi-Turn AI Agent Cost Estimate',
      `- **Workload:** ${runsPerMonth.toLocaleString()} runs/mo × ${metrics.T} turns/run`,
      `- **Compounded input per run:** ${Math.round(metrics.compoundedInputPerRun).toLocaleString()} tok (final turn peak: ${Math.round(metrics.peakFinalTurnInput).toLocaleString()} tok)`,
      `- **Output per run:** ${Math.round(metrics.totalOutputPerRun).toLocaleString()} tok`,
      `- **Cost per agent run:** ${money(metrics.totalPerRun)} (${cacheHitPercent}% prefix cache) / ${money(metrics.totalPerRunNoCache)} uncached`,
      `- **Estimated monthly bill:** ${money(metrics.monthlyBill)} cached (${money(metrics.monthlyNoCache)} uncached)`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="card calculator">
      <h2>Multi-Turn AI Agent Cost Calculator</h2>
      <p className="muted">
        Model how conversation history, tool outputs, and MCP schemas compound across every turn of an agent loop — plus how much prompt caching cuts the bill.
      </p>

      <div className="field" style={{ marginTop: '16px' }}>
        <span>Quick-fill model pricing tier (editable below — verify current official provider rates)</span>
        <select
          onChange={(e) => applyPreset(e.target.value)}
          defaultValue="mid-coding"
          style={{
            width: '100%',
            border: '1px solid var(--line)',
            borderRadius: '9px',
            background: '#0d1527',
            color: 'var(--text)',
            padding: '11px 12px',
            font: 'inherit',
          }}
        >
          {RATE_PRESETS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Agent runs per month</span>
          <input type="number" min="1" value={runsPerMonth} onChange={(e) => setRunsPerMonth(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>LLM calls (turns) per agent run</span>
          <input type="number" min="1" max="200" value={turnsPerRun} onChange={(e) => setTurnsPerRun(Number(e.target.value) || 1)} />
        </label>
        <label className="field">
          <span>System prompt + MCP schema tokens</span>
          <input type="number" min="0" value={systemAndMcpTokens} onChange={(e) => setSystemAndMcpTokens(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Initial user task / retrieved docs tokens</span>
          <input type="number" min="0" value={initialTaskTokens} onChange={(e) => setInitialTaskTokens(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Added tool output + history tokens per turn</span>
          <input type="number" min="0" value={contextGrowthPerTurn} onChange={(e) => setContextGrowthPerTurn(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Model output + reasoning tokens per turn</span>
          <input type="number" min="0" value={outputTokensPerTurn} onChange={(e) => setOutputTokensPerTurn(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Prefix prompt cache hit rate (%)</span>
          <input type="number" min="0" max="100" value={cacheHitPercent} onChange={(e) => setCacheHitPercent(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Uncached input price / 1M tokens ($)</span>
          <input type="number" min="0" step="0.01" value={inputRate} onChange={(e) => setInputRate(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Cached input price / 1M tokens ($)</span>
          <input type="number" min="0" step="0.01" value={cachedRate} onChange={(e) => setCachedRate(Number(e.target.value) || 0)} />
        </label>
        <label className="field">
          <span>Output price / 1M tokens ($)</span>
          <input type="number" min="0" step="0.01" value={outputRate} onChange={(e) => setOutputRate(Number(e.target.value) || 0)} />
        </label>
      </div>

      <div className="results">
        <div className="result">
          <span>Cost per agent run (cached)</span>
          <strong>{money(metrics.totalPerRun)}</strong>
        </div>
        <div className="result">
          <span>Monthly bill (with cache)</span>
          <strong>{money(metrics.monthlyBill)}</strong>
        </div>
        <div className="result">
          <span>Monthly bill (uncached)</span>
          <strong>{money(metrics.monthlyNoCache)}</strong>
        </div>
        <div className="result">
          <span>Compounded input / run</span>
          <strong>{Math.round(metrics.compoundedInputPerRun).toLocaleString()} tok</strong>
        </div>
        <div className="result">
          <span>Peak context on turn {metrics.T}</span>
          <strong>{Math.round(metrics.peakFinalTurnInput).toLocaleString()} tok</strong>
        </div>
        <div className="result">
          <span>Naive flat calculator would guess</span>
          <strong>{money(metrics.monthlyNaiveEstimate)}/mo</strong>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '18px' }}>
        <p className="note" style={{ margin: 0 }}>
          Without caching, compounding history makes a {metrics.T}-turn run <strong>{metrics.flatUnderestimateRatio.toFixed(1)}×</strong> more expensive than naive flat-token calculators estimate.
        </p>
        <button type="button" className="button secondary" onClick={copyBudget}>
          {copied ? 'Copied Budget Markdown ✓' : 'Copy Budget Markdown'}
        </button>
      </div>
    </section>
  );
}
