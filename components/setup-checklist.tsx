'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'agent-tools-setup-checklist';

const steps: { title: string; hint: string }[] = [
  { title: 'Confirm the supported operating system and current tool version.', hint: 'Start with the basics: the wrong OS or an outdated version explains most setup failures.' },
  { title: 'Confirm Node.js, Python, or other runtime versions from the official documentation.', hint: 'Check the version the official docs ask for — not just the version you happen to have installed.' },
  { title: 'Check that the executable is available on PATH in the same shell used by the agent.', hint: 'Run it in the same shell the agent uses; a PATH that works in your terminal may not work there.' },
  { title: 'Review browser extension permissions and local connection settings.', hint: 'A blocked extension or a closed local connection stops the browser connector from reaching the agent.' },
  { title: 'Validate MCP server command, arguments, environment variables, and working directory.', hint: 'One wrong argument, missing variable, or wrong working directory is enough to keep an MCP server from starting.' },
  { title: 'Copy the exact error message and test one change at a time.', hint: 'Keep the exact error text, change one thing, then test again — so you know which change fixed it.' },
];

export default function SetupChecklist() {
  const [done, setDone] = useState<boolean[]>(() => steps.map(() => false));
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === steps.length && parsed.every((v) => typeof v === 'boolean')) {
          setDone(parsed as boolean[]);
        }
      }
    } catch {
      // A corrupt saved value is ignored; the checklist starts empty.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {
      // Storage may be unavailable in private browsing; the checklist still works for this visit.
    }
  }, [done, loaded]);

  const doneCount = done.filter(Boolean).length;
  const percent = Math.round((doneCount / steps.length) * 100);

  function toggle(index: number) {
    setDone((prev) => prev.map((value, i) => (i === index ? !value : value)));
  }

  function reset() {
    setDone(steps.map(() => false));
  }

  return (
    <div className="card checklist">
      <h2>Start with the basics</h2>
      <div className="checklist-progress">
        <p aria-live="polite"><strong>{doneCount} of {steps.length} done</strong>{doneCount === steps.length ? ' — setup checks complete.' : ''}</p>
        <button className="button secondary checklist-reset" type="button" onClick={reset}>Reset</button>
      </div>
      <div className="progress" role="progressbar" aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={steps.length} aria-label="Setup checklist progress"><span style={{ width: `${percent}%` }} /></div>
      <ol className="setup-steps">
        {steps.map((step, index) => (
          <li key={step.title} className={done[index] ? 'is-done' : ''}>
            <label>
              <input type="checkbox" checked={done[index]} onChange={() => toggle(index)} />
              <span>
                <strong>{step.title}</strong>
                <span className="step-hint">{step.hint}</span>
              </span>
            </label>
          </li>
        ))}
      </ol>
      <p className="note">Do not paste API keys or private source code into a troubleshooting form. Your progress is saved in this browser only.</p>
    </div>
  );
}
