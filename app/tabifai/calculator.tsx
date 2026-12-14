'use client';

import { useState } from 'react';

const plans = [
  { name: 'Free trial', price: 0, credits: 1000, datasets: 2, rows: 30, note: 'daily / weekly / monthly runs' },
  { name: 'Pro', price: 49, credits: 30000, datasets: 20, rows: 50000, note: 'hourly runs, 5 members' },
  { name: 'Business', price: 399, credits: 300000, datasets: Infinity, rows: 500000, note: 'cron schedules, unlimited members' },
];

export default function Calculator() {
  const [creditsPerRun, setCreditsPerRun] = useState(250);
  const [runsPerMonth, setRunsPerMonth] = useState(120);
  const [datasets, setDatasets] = useState(5);
  const [rows, setRows] = useState(10000);

  const monthlyCredits = creditsPerRun * runsPerMonth;
  const fit = plans.find(
    (p) => monthlyCredits <= p.credits && datasets <= p.datasets && rows <= p.rows,
  );
  const perThousand = fit && fit.price > 0 ? (fit.price / fit.credits) * 1000 : null;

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
      {field('Credits per run (from a trial run — Tabifai shows tool prices before a scraper uses them)', creditsPerRun, setCreditsPerRun)}
      {field('Runs per month (all datasets combined)', runsPerMonth, setRunsPerMonth)}
      {field('Datasets', datasets, setDatasets)}
      {field('Rows stored', rows, setRows)}
      <p>
        <strong>
          {monthlyCredits.toLocaleString()} credits/month →{' '}
          {fit
            ? `${fit.name} at $${fit.price}/month (${fit.credits.toLocaleString()} credits, ${fit.note})`
            : 'over the Business plan limits — you would need top-up packs (which never expire) or a custom arrangement; top-up pricing is not asserted here'}
        </strong>
      </p>
      <p>
        {perThousand !== null
          ? `That plan works out to about $${perThousand.toFixed(2)} per 1,000 credits if you use the full allowance. `
          : ''}
        Credits are the hard part to forecast: one balance covers the AI, sandboxes, browsers and
        data tools, so measure credits per run on your own target sites during the free trial
        before trusting any estimate — including this one. Yearly billing gets two months free.
      </p>
    </div>
  );
}
