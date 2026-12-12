'use client';

import { useState } from 'react';

export default function Calculator() {
  const [input, setInput] = useState(100000);
  const [cachedPct, setCachedPct] = useState(50);
  const [output, setOutput] = useState(10000);
  const [tier, setTier] = useState<'standard' | 'batch' | 'fast'>('standard');
  const [requests, setRequests] = useState(1000);

  const long = input > 272000;
  const mult = tier === 'batch' ? 0.5 : tier === 'fast' ? 2 : 1;
  const inRate = (long ? 16 : 8) * mult;
  const cachedRate = (long ? 0.8 : 0.4) * mult;
  const outRate = (long ? 60 : 40) * mult;
  const cached = (input * Math.min(100, Math.max(0, cachedPct))) / 100;
  const fresh = input - cached;
  const perRequest =
    (fresh / 1e6) * inRate + (cached / 1e6) * cachedRate + (output / 1e6) * outRate;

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
      {field('Input tokens per request', input, setInput)}
      {field('Cached share of input (%)', cachedPct, setCachedPct)}
      {field('Output tokens per request', output, setOutput)}
      {field('Requests', requests, setRequests)}
      <label style={{ display: 'block', marginBottom: 12 }}>
        Tier
        <select
          value={tier}
          onChange={(e) => setTier(e.target.value as typeof tier)}
          style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}
        >
          <option value="standard">Standard</option>
          <option value="batch">Batch (half price)</option>
          <option value="fast">Fast mode (double)</option>
        </select>
      </label>
      <p>
        <strong>
          ${perRequest.toFixed(4)} per request · ${(perRequest * requests).toFixed(2)} for{' '}
          {requests.toLocaleString()} requests
        </strong>
      </p>
      <p>
        Rates applied: ${inRate.toFixed(2)} input / ${cachedRate.toFixed(2)} cached / $
        {outRate.toFixed(2)} output per 1M tokens
        {long
          ? ' — long-context rates, because input is over 272,000 tokens and the whole request reprices.'
          : ' — standard rates, input at or under 272,000 tokens.'}{' '}
        Cache-write fees ($10 per 1M tokens for 30-minute retention at short context) are not
        included.
      </p>
    </div>
  );
}
