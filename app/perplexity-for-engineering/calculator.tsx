'use client';
import { useState } from 'react';
export default function Calculator() {
  const [creditsPerTask, setCreditsPerTask] = useState(1000);
  const [tasks, setTasks] = useState(20);
  const monthlyCredits = creditsPerTask * tasks;
  const dollars = monthlyCredits / 100; // 100 credits = $1 (Perplexity Help Center, checked 20 Dec 2026)
  const maxOverage = Math.max(0, monthlyCredits - 10000);
  const proBonusTasks = creditsPerTask > 0 ? Math.floor(4000 / creditsPerTask) : 0;
  const maxTasks = creditsPerTask > 0 ? Math.floor(10000 / creditsPerTask) : 0;
  const num = (label: string, value: number, set: (n: number) => void, min: number) => (
    <label style={{ display: 'block', marginBottom: 12 }}>{label}
      <input type="number" min={min} value={value} onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }} />
    </label>
  );
  return (<div>
    {num('Credits per coding task (your measured average)', creditsPerTask, setCreditsPerTask, 0)}
    {num('Coding tasks per month', tasks, setTasks, 0)}
    <p><strong>{tasks} tasks × {creditsPerTask.toLocaleString()} credits = {monthlyCredits.toLocaleString()} credits a month = ${dollars.toFixed(2)} at 100 credits = $1</strong> (${(creditsPerTask / 100).toFixed(2)} per task).</p>
    <p>Against the plans: Max includes 10,000 credits a month, enough for about {maxTasks} tasks at this size{maxOverage > 0 ? `, leaving ${maxOverage.toLocaleString()} credits (${(maxOverage / 100).toFixed(2)} dollars) to buy on top of the $200 subscription` : ', with headroom to spare — unused monthly credits do not roll over'}. Pro includes no monthly credits: its one-time 4,000-credit new-subscriber bonus covers about {proBonusTasks} such tasks, after which heavy work means buying credits at $1 per 100 or staying inside the weekly included usage on Light effort.</p>
    <p>Perplexity does not publish a credit price per coding task or per model, so measure your own average first: in the CLI, <code>/usage</code> shows the current session and <code>perplexity computer session usage last</code> shows what your last session in a folder used. Credit pricing may change, per Perplexity. Rates checked 20 December 2026.</p>
  </div>);
}
