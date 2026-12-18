'use client';
import { useState } from 'react';
export default function Calculator() {
  const [shared, setShared] = useState(20000);
  const [questions, setQuestions] = useState(50);
  const [perQ, setPerQ] = useState(70);
  const [requests, setRequests] = useState(10000);
  const totalInput = shared + questions * perQ;
  const perRequest = (totalInput / 1e6) * 0.10;
  const perQuestion = questions > 0 ? perRequest / questions : 0;
  const monthly = perRequest * requests * 30;
  const naive = questions * ((shared + perQ) / 1e6) * 0.10;
  const field = (label: string, value: number, set: (n: number) => void) => (
    <label style={{ display: 'block', marginBottom: 12 }}>{label}
      <input type="number" min={0} value={value} onChange={(e) => set(Number(e.target.value) || 0)}
        style={{ display: 'block', width: '100%', marginTop: 4, padding: 8 }} />
    </label>
  );
  return (<div>
    {field('Shared input tokens per request (document / image / video / PDF)', shared, setShared)}
    {field('Questions per request (max 1,000)', questions, setQuestions)}
    {field('Tokens per question (instructions + criteria, ~70 typical)', perQ, setPerQ)}
    {field('Requests per day', requests, setRequests)}
    <p><strong>${perRequest.toFixed(5)} per request · ${perQuestion.toFixed(6)} per question · ${monthly.toFixed(2)} per month</strong> at {requests.toLocaleString()} requests/day.</p>
    <p>Math: ({shared.toLocaleString()} shared + {questions} × {perQ} question tokens) = {totalInput.toLocaleString()} input tokens × $0.10/1M. Output is $0 and there are no thinking-token charges. Asking the same {questions} questions as {questions} separate requests would resend the shared input every time and cost ${naive.toFixed(5)} per document instead — batching questions into one request is the whole pricing trick. Note there is no context caching or Batch API, so a shared input resent across different requests bills in full each time.</p>
  </div>);
}
