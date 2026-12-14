'use client';

import { useState } from 'react';

export default function Calculator() {
  const [runsPerMonth, setRunsPerMonth] = useState(20);
  const [paidTools, setPaidTools] = useState(3);
  const [lifetimePrice, setLifetimePrice] = useState(29);
  const [horizonMonths, setHorizonMonths] = useState(12);

  const freeRuns = 5 * Math.min(9, Math.max(0, paidTools));
  const totalRuns = runsPerMonth * horizonMonths;
  const paidRuns = Math.max(0, totalRuns - freeRuns);
  const costPerPaidRun = paidRuns > 0 ? lifetimePrice / paidRuns : null;
  const weeksOfFree = runsPerMonth > 0 ? (freeRuns / runsPerMonth) * 4.33 : Infinity;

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
      {field('Finished runs per month across the nine paid tools (Inspect, Clone page, Clone prompt, Design MD, Extract assets, Edit text, Responsive viewer, Swap fonts, Move & delete)', runsPerMonth, setRunsPerMonth)}
      {field('How many of those nine tools you actually use (1–9; each carries its own 5 free uses)', paidTools, setPaidTools)}
      {field('Lifetime price in USD (launch coverage reported $29 one-time on 13 Dec 2026; Sitepeel’s static pages do not publish the figure — edit this to your checkout price)', lifetimePrice, setLifetimePrice)}
      {field('Months you expect to keep using it', horizonMonths, setHorizonMonths)}
      <p>
        <strong>
          {freeRuns} free runs in total
          {Number.isFinite(weeksOfFree)
            ? ` — about ${weeksOfFree.toFixed(1)} weeks at your pace`
            : ''}
          .{' '}
          {paidRuns === 0
            ? `Your ${totalRuns.toLocaleString()} runs over ${horizonMonths} months fit inside the free allowance: stay free, and spend the free runs on real reference sites, not demos.`
            : `Over ${horizonMonths} months you would run ${totalRuns.toLocaleString()} times, so ${paidRuns.toLocaleString()} runs sit beyond the free allowance. Lifetime access at $${lifetimePrice} works out to about $${costPerPaidRun?.toFixed(2)} per extra run — and it also unlocks unlimited website tools, asset downloads and your saved library.`}
        </strong>
      </p>
      <p>
        Two catches the math hides. First, the 5 free uses are per tool and belong to your
        account — reinstalling or switching computers does not reset them, so spreading runs
        across tools stretches the free tier further than hammering Design MD alone. Second,
        Sitepeel says it does not offer voluntary refunds after purchase, so burn the free
        uses first and only pay once the output has earned a place in your workflow.
      </p>
    </div>
  );
}
