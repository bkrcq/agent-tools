'use client';
import { useState } from 'react';
export default function Calculator() {
  const [inputK, setInputK] = useState(1000);
  const [cachePct, setCachePct] = useState(0);
  const [outputK, setOutputK] = useState(200);
  const [tasks, setTasks] = useState(1000);
  const cached = Math.min(100, Math.max(0, cachePct || 0)) / 100;
  // Standard tier per 1M tokens: input $1.50, cached input $0.075, output $7.50 (thinking included).
  const inputCost = (inputK / 1000) * ((1 - cached) * 1.50 + cached * 0.075);
  const perTask = (reduction: number) => inputCost + (outputK / 1000) * (1 - reduction) * 7.50;
  const scenarios = [0, 0.2, 0.4].map((r) => ({ r, cost: perTask(r) }));
  const num = (label: string, value: number, set: (n: number) => void, min: number, max?: number) => (
    <label style={{ display: 'block', marginBottom: 12 }}>{label}
      <input type="number" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }} />
    </label>
  );
  return (<div>
    {num('Input tokens per task (thousands)', inputK, setInputK, 0)}
    {num('Share of input served from cache (%)', cachePct, setCachePct, 0, 100)}
    {num('Baseline output tokens per task on Hydrogen (thousands)', outputK, setOutputK, 0)}
    {num('Tasks per month', tasks, setTasks, 0)}
    <p><strong>Per task: {scenarios.map((s) => `${Math.round(s.r * 100)}% fewer output tokens $${s.cost.toFixed(2)}`).join(' · ')}</strong> at {inputK}k input ({cachePct}% cached) + {outputK}k baseline output. Monthly at {tasks} tasks: {scenarios.map((s) => `$${(s.cost * tasks).toFixed(2)}`).join(' / ')}.</p>
    <p>Math, shown in full for the 40% case: {inputK}k input = {(inputK / 1000).toFixed(3)}M tokens × ({100 - cachePct}% × $1.50 + {cachePct}% × $0.075) = ${inputCost.toFixed(2)}, plus {outputK}k output × 60% × $7.50 per million = ${((outputK / 1000) * 0.6 * 7.50).toFixed(2)}, total ${scenarios[2].cost.toFixed(2)} per task. Helium&rsquo;s list price equals Hydrogen&rsquo;s, so 0% fewer output tokens means 0% saving; Google claims over 40% fewer output tokens at matched intelligence (vendor claim — measure on the free tier). Batch/Flex halve these figures, Priority multiplies them by 1.8. Rates checked 19 December 2026.</p>
  </div>);
}
