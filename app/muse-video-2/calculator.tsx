'use client';
import { useState } from 'react';
export default function Calculator() {
  const [seconds, setSeconds] = useState(10);
  const [mode, setMode] = useState<'new' | 'edit'>('new');
  const [clipsPerDay, setClipsPerDay] = useState(20);
  const [daysPerMonth, setDaysPerMonth] = useState(30);
  const [refImages, setRefImages] = useState(0);
  const secs = Math.min(30, Math.max(4, seconds || 4));
  const outputCost = secs * 0.08;
  const inputCost = mode === 'edit' ? secs * 0.08 : 0;
  const imageCost = refImages * 0.01;
  const perClip = outputCost + inputCost + imageCost;
  const perNew = outputCost + imageCost;
  const perEdit = outputCost * 2 + imageCost;
  const monthly = perClip * clipsPerDay * daysPerMonth;
  const num = (label: string, value: number, set: (n: number) => void, min: number, max?: number) => (
    <label style={{ display: 'block', marginBottom: 12 }}>{label}
      <input type="number" min={min} max={max} value={value} onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }} />
    </label>
  );
  return (<div>
    {num('Clip length in seconds (4-30, default 10)', seconds, setSeconds, 4, 30)}
    <label style={{ display: 'block', marginBottom: 12 }}>Mode
      <select value={mode} onChange={(e) => setMode(e.target.value as 'new' | 'edit')}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }}>
        <option value="new">New clip (output seconds only)</option>
        <option value="edit">Edit / continue existing clip (input + output seconds)</option>
      </select>
    </label>
    {num('Clips per day', clipsPerDay, setClipsPerDay, 0)}
    {num('Days per month', daysPerMonth, setDaysPerMonth, 0, 31)}
    {num('Reference images generated with Muse Image 2, per clip ($0.01 each)', refImages, setRefImages, 0)}
    <p><strong>${perClip.toFixed(2)} per clip in {mode === 'edit' ? 'edit' : 'new'} mode · ${monthly.toFixed(2)} per month</strong> at {clipsPerDay} clips/day × {daysPerMonth} days.</p>
    <p>Math, shown in full: output {secs}s × $0.08 = ${outputCost.toFixed(2)}
      {mode === 'edit' ? <> plus input video {secs}s × $0.08 = ${inputCost.toFixed(2)} (edits and continuations bill BOTH sides)</> : <> and no input-video charge for a fresh generation</>}
      {refImages > 0 ? <> plus {refImages} Image 2 reference image{refImages === 1 ? '' : 's'} × $0.01 = ${imageCost.toFixed(2)}</> : null}
      {' '}= ${perClip.toFixed(2)} per clip. Same length for comparison: a {secs}s new clip is ${perNew.toFixed(2)}, a {secs}s edit is ${perEdit.toFixed(2)} — exactly double before images. Reference images and audio you supply carry no separate charge on Meta&rsquo;s pricing page; the $0.01 above is only for images Muse Image 2 returns.</p>
  </div>);
}
