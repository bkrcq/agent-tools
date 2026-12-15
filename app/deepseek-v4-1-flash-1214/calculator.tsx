'use client';

import { useState } from 'react';

export default function Calculator() {
  const [input, setInput] = useState(1200000);
  const [cachedPct, setCachedPct] = useState(90);
  const [output, setOutput] = useState(45000);
  const [when, setWhen] = useState<'offpeak' | 'peak'>('offpeak');
  const [runs, setRuns] = useState(100);

  const mult = when === 'peak' ? 2 : 1;
  const inRate = 0.15 * mult;
  const cachedRate = 0.003 * mult;
  const outRate = 0.60 * mult;
  const cached = (input * Math.min(100, Math.max(0, cachedPct))) / 100;
  const fresh = input - cached;
  const perRun =
    (fresh / 1e6) * inRate + (cached / 1e6) * cachedRate + (output / 1e6) * outRate;
  const noCache =
    (input / 1e6) * inRate + (output / 1e6) * outRate;

  const field = (label: string, value: number, set: (n: number) => void) => (
    <label style={{ display: 'block', marginBottom: 12 }}>
      {label}
      <input
        type="number"
        min={0}
        value={value}
        onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
      />
    </label>
  );

  return (
    <div>
      {field('Total input tokens per agent run (all turns)', input, setInput)}
      {field('Cache-hit share of input (%)', cachedPct, setCachedPct)}
      {field('Output tokens per run', output, setOutput)}
      {field('Runs', runs, setRuns)}
      <label style={{ display: 'block', marginBottom: 12 }}>
        When does it run?
        <select
          value={when}
          onChange={(e) => setWhen(e.target.value as typeof when)}
          style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
        >
          <option value="offpeak">Off-peak (half price)</option>
          <option value="peak">Peak — Mon–Fri 01:00–04:00 &amp; 06:00–10:00 UTC</option>
        </select>
      </label>
      <p>
        <strong>
          ${perRun.toFixed(4)} per run · ${(perRun * runs).toFixed(2)} for{' '}
          {runs.toLocaleString()} runs
        </strong>
      </p>
      <p>
        Rates applied: ${inRate.toFixed(3)} input (cache miss) / ${cachedRate.toFixed(3)}{' '}
        cache hit / ${outRate.toFixed(2)} output per 1M tokens ({when === 'peak' ? 'peak' : 'off-peak'}).
        The same run with a 0% cache-hit rate would cost ${noCache.toFixed(4)} — cache hits are
        billed at 2% of a miss, so keeping your system-prompt prefix stable matters more than
        any other line on this page.
      </p>
    </div>
  );
}
