'use client';
import { useState } from 'react';
export default function Calculator() {
  const [inputM, setInputM] = useState(100);
  const [cachePct, setCachePct] = useState(50);
  const [outputM, setOutputM] = useState(20);
  const cached = Math.min(100, Math.max(0, cachePct || 0)) / 100;
  const cost = (inp: number, cache: number, out: number) =>
    inputM * (1 - cached) * inp + inputM * cached * cache + outputM * out;
  const flash = cost(0.21, 0.025, 0.60);
  const nano = cost(0.105, 0.0125, 0.30);
  const num = (label: string, value: number, set: (n: number) => void, min: number, max?: number) => (
    <label style={{ display: 'block', marginBottom: 12 }}>{label}
      <input type="number" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }} />
    </label>
  );
  return (<div>
    {num('Input tokens per month (millions)', inputM, setInputM, 0)}
    {num('Share of input served from cache (%)', cachePct, setCachePct, 0, 100)}
    {num('Output tokens per month (millions)', outputM, setOutputM, 0)}
    <p><strong>Mistral 5 Flash ${flash.toFixed(2)}/month · Mistral 5 Nano ${nano.toFixed(2)}/month</strong> at {inputM}M input ({cachePct}% cached) + {outputM}M output.</p>
    <p>Math, shown in full for Flash: {inputM}M × {(100 - cachePct)}% uncached × $0.21 + {inputM}M × {cachePct}% cached × $0.025 + {outputM}M output × $0.60 = ${flash.toFixed(2)}. Nano is exactly half on every rate ($0.105 / $0.0125 / $0.30), so Nano is always exactly half the Flash bill for the same traffic — the choice is capability and latency, not a pricing puzzle. Preview prices checked 18 December 2026 on Mistral&rsquo;s announcement; they can change before general availability.</p>
  </div>);
}
