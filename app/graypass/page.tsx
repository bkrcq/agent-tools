import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'GrayPass: Verify Control Before Agent Actions',
  description:
    'GrayPass checks whether the expected person is still in control before a sensitive action runs, using Brainprint behavior evidence and a signed Proof of Agency.',
  alternates: { canonical: '/graypass/' },
};

const faqs = [
  {
    q: 'What is GrayPass?',
    a: 'GrayPass is a post-login security service from Y Combinator’s Fall 2026 batch. It adds a check right before a sensitive action executes — a payment, a payout-account change, an admin grant, a customer-data export — and returns one of four decisions: allow, verify again, hold, or deny. Your application enforces the result before executing the action. It launched publicly on 28 October 2026 and finished #4 on Product Hunt’s daily leaderboard on 28 November 2026. The founders are Arav Mathur (19, CEO) and Aditya Ranjan (18).',
  },
  {
    q: 'What is a Brainprint?',
    a: 'A Brainprint is GrayPass’s privacy-preserving, tenant-scoped model of how an enrolled person interacts with software: pointer movement and click timing, the gaps between keystrokes and how long each key stays pressed, and scrolling bursts, pauses and direction changes. It measures movement and timing, not the words typed or the content on screen — the browser SDK derives features locally before sending evidence. A Brainprint is continuity evidence only: it does not establish identity, intent, or permission on its own, and it stays scoped to the customer — it can be deleted when the customer deletes the subject.',
  },
  {
    q: 'What are the four decisions GrayPass returns?',
    a: 'Allow, verify again, hold, or deny. GrayPass weighs identity, device, session and transaction context plus Brainprint continuity evidence against your policy for that specific action, then returns one of the four. Your application enforces the result before the action runs. When the evidence is uncertain or stale, your policy decides — it can require fresh approval or route the action to a reviewer instead of letting it through.',
  },
  {
    q: 'What is Proof of Agency?',
    a: 'When an action is allowed in enforce mode, GrayPass returns a short-lived signed proof bound to that exact action and your application — subject, environment, audience, action and validity interval. Your backend verifies the binding with the Node SDK and consumes the proof online before executing the operation, so the approval cannot be replayed against a different action. For actions that need explicit approval, GrayPass supports action-bound passkey challenges, and holds go to an attributed reviewer whose decision is resolved against the original pending request.',
  },
  {
    q: 'How is GrayPass different from 1Password for Agents?',
    a: 'They guard different moments. 1Password for Agents, launched 22 October 2026, solves the sign-in: an agent can use a saved login without seeing or storing the password — you approve the item in your 1Password app, and the extension fills it directly into the site. GrayPass solves the moment after sign-in: is the expected person still in control when the sensitive action runs, including when an agent is acting on their behalf? One protects the credential at login; the other checks continued control at the action. They are complementary layers, not substitutes — and neither replaces your identity provider, passkeys, or MFA.',
  },
  {
    q: 'How much does GrayPass cost?',
    a: 'There is no public pricing page. GrayPass starts with a Request Evaluation: you describe your company, the action you want to protect, and your current stack, and start with one workflow to assess it before changing production behavior. As of late November 2026 the site said it was accepting a new batch of evaluations until 30 November. Check graypass.com for current pricing and evaluation terms before budgeting.',
  },
  {
    q: 'What are the limits of behavioral evidence?',
    a: 'Behavioral evidence is probabilistic, not a verdict. A Brainprint shows that interaction patterns match the enrolled person; it cannot prove who someone is, what they intend, or whether they are authorized to act. Sessions vary — not every session has typing, pointer and scrolling evidence — and missing or stale evidence has to fall back to your policy, which may mean more verification prompts or held actions. Treat GrayPass as one more input to a decision at the points where misplaced trust is expensive, and evaluate it in its sandbox before wiring it into production.',
  },
];

const faqJson = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const articleJson = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'GrayPass: Verify Control Before Agent Actions',
  description:
    'What GrayPass checks before a sensitive action runs, how its Brainprint works, the four decisions it returns, and how it differs from 1Password for Agents — plus the MRR claim, read carefully.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-11-29',
  dateModified: '2026-11-29',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">GrayPass · 29 Nov 2026</p>
      <h1>GrayPass: Verify Who&rsquo;s in Control Before an Agent Acts</h1>
      <p className="lead">
        A successful login at 9 a.m. says nothing about who is driving the session at
        2 p.m. — and it says even less once the user hands the task to an AI agent.
        GrayPass, a Y Combinator Fall 2026 startup, adds a check right before a
        sensitive action executes: a payment, a payout-account change, an admin grant,
        a customer-data export. It weighs identity, device, session and transaction
        context plus a behavioral &ldquo;Brainprint&rdquo; against your policy, and returns
        allow, verify again, hold, or deny. It launched publicly on 28 October 2026
        and finished #4 on Product Hunt on 28 November 2026. There is no public
        pricing — it starts with a Request Evaluation.
      </p>

      <div className="prose">
        <h2>What GrayPass does</h2>
        <p>
          GrayPass&rsquo;s pitch is that authentication happens once, at login, but the
          consequential actions happen later — and by then the actor may have changed.
          Someone signs in, then hands a task to an agent to book travel, pay invoices
          or change settings. The account stays the same; the actor carrying out the
          task does not. As co-founder and CEO Arav Mathur puts it, &ldquo;the account
          can stay the same while the actor changes.&rdquo; The same gap opens without
          any agent at all: a session left open on a shared machine, a token passed
          along, a laptop handed over.
        </p>
        <p>
          GrayPass works alongside passwords, passkeys, multi-factor authentication
          and identity providers rather than replacing them. Those establish who
          entered. GrayPass is added at the point where the application needs fresh
          assurance before an important action — the moment where misplaced trust
          costs the most. The company&rsquo;s examples are payments, payout-account
          changes, administrator access grants, customer-data exports and API key
          rotation. The founders are Mathur (19) and Aditya Ranjan (18), based in San
          Francisco.
        </p>

        <h2>Brainprint, and what it is not</h2>
        <p>
          The behavioral layer is called a <strong>Brainprint</strong>: a model of how
          an enrolled person interacts with software. Three signals feed it. First,
          pointer movement and click timing — how someone moves through software,
          including changes in speed, curves and pauses. Second, keystroke timing —
          the gaps between keystrokes and how long each key stays pressed, which the
          company describes as one interaction rhythm. Third, scrolling — bursts,
          pauses and changes in direction. The browser SDK derives these features
          locally before sending evidence, and the available modalities vary by
          session: not every session needs typing, pointer and scrolling evidence.
        </p>
        <p>
          Say this plainly, because it is the easiest thing to misread: a Brainprint
          is evidence of <em>continuity</em>, not proof of identity. GrayPass is
          explicit that it does not independently establish who someone is, what they
          intend, or whether they are authorized to act — and that it evaluates
          movement rather than the content of what someone types or sees. The
          representation is privacy-preserving and tenant-scoped, and it can be
          deleted when the customer deletes the subject. The distinction matters most
          in the agent case: the agent may be legitimately authorized, or it may not
          be — the Brainprint only says whether the interaction still looks like the
          enrolled person, and the policy decides what follows.
        </p>

        <h2>The four decisions</h2>
        <table>
          <thead>
            <tr><th>Decision</th><th>What happens</th></tr>
          </thead>
          <tbody>
            <tr><td>Allow</td><td>The action proceeds. In enforce mode, GrayPass returns a signed Proof of Agency bound to that exact action.</td></tr>
            <tr><td>Verify again</td><td>Fresh verification is required first — for example an action-bound passkey challenge approving the saved request.</td></tr>
            <tr><td>Hold</td><td>The action waits for review. Holds go to an attributed reviewer, and the decision is resolved against the original pending request.</td></tr>
            <tr><td>Deny</td><td>The action does not run.</td></tr>
          </tbody>
        </table>
        <p>
          Your application enforces the result before executing the action — GrayPass
          decides, it does not execute. When the evidence is uncertain or stale, the
          policy determines the outcome: allow, fresh approval, a hold, or a denial.
          That is the design choice that matters for agent workflows: an agent that
          has drifted off the enrolled person&rsquo;s behavior does not silently inherit
          the login&rsquo;s authority.
        </p>

        <h2>Proof of Agency</h2>
        <p>
          An allowed action in enforce mode comes with a short-lived signed proof
          that binds the request to a subject, an environment, an audience, the exact
          action and a validity interval. Your backend verifies that binding with the
          Node SDK and consumes the proof online before executing the operation, so
          an approval for one action cannot be replayed against another. The
          documentation frames it as three linked objects: the evidence, the policy
          decision, and the proof — and it is explicit that evidence and authorization
          are different objects. A Brainprint is evidence; the proof is authorization,
          and only the proof lets the action run.
        </p>

        <h2>How integration works</h2>
        <p>
          The integration has three parts. The browser SDK enrolls a Brainprint
          through ordinary interaction and collects fresh evidence in observation
          sessions, reporting accepted coverage so the application can show enrollment
          progress. The backend requests a decision from GrayPass before executing a
          protected action. The Node SDK verifies the signed proof for an allowed
          action. The docs ship a quickstart that runs the whole flow against a
          sandbox payout-destination change, and a Console that brings credentials,
          browser origins, actions, policies, subjects, activity, evaluations,
          webhook delivery and billing into one workspace. The runnable example
          requires Node.js 22.17 or later in the Node 22 line.
        </p>
        <p>
          For evaluation, GrayPass offers a sandbox and a shadow mode: read operator
          continuity against the enrolled behavioral reference, operator-change
          indicators within the session, and automation indicators in the accepted
          observations, before any production behavior changes. Start with one
          workflow, measure how the policy behaves on your own devices and users,
          and only then decide what a hold or a denial is worth.
        </p>

        <h2>GrayPass vs 1Password for Agents</h2>
        <p>
          The comparison the launch invites is with 1Password for Agents, which
          launched the same month — 22 October 2026 — as the trust layer for personal
          AI agents. The two guard different moments, and the table is the fastest
          way to see it:
        </p>
        <table>
          <thead>
            <tr><th></th><th>GrayPass</th><th>1Password for Agents</th></tr>
          </thead>
          <tbody>
            <tr><td>Moment guarded</td><td>Before a sensitive action runs, after sign-in</td><td>At sign-in, when the agent needs a credential</td></tr>
            <tr><td>Question answered</td><td>Is the expected person still in control?</td><td>May this agent use this saved login?</td></tr>
            <tr><td>Mechanism</td><td>Behavioral Brainprint + identity, device, session and transaction context, weighed against policy</td><td>Split-key encryption; you approve the item in 1Password, the extension fills it directly — the agent never sees the password</td></tr>
            <tr><td>Output</td><td>Allow, verify again, hold, or deny — plus a signed Proof of Agency for allowed actions</td><td>The credential filled into the sign-in form on your behalf</td></tr>
            <tr><td>Human approval</td><td>Policy-driven: passkey challenge or attributed reviewer on hold</td><td>Every new access request opens 1Password; an agent cannot approve its own requests</td></tr>
            <tr><td>Agent partners</td><td>Any application that integrates the SDK</td><td>Muse, Claude Duet, ChatGPT Work, Grok Bot, Town, and others</td></tr>
          </tbody>
        </table>
        <p>
          The practical reading: if your worry is an agent getting hold of a password
          to sign in, that is 1Password&rsquo;s problem. If your worry is what the agent
          — or anyone else holding the session — does once it is in, that is
          GrayPass&rsquo;s. A team that lets agents move money will eventually want
          both: the credential never leaves the vault, and the wire still gets a
          second check before it goes out. Neither replaces the login stack, and
          neither should be read as a guarantee — one guards the credential, the
          other guards the action, and both leave the final enforcement to the
          application.
        </p>

        <h2>The $9K to $66K MRR claim, read carefully</h2>
        <p>
          The number that travelled furthest from the launch is the company&rsquo;s own
          claim of growing from $9K to $66K in monthly recurring revenue in two
          months — about 630% — alongside 900K+ sessions processed. Treat both
          figures as vendor claims: no independent source has confirmed them, and the
          outlet that reported the claim could not open the original post. The
          product facts on this page (the four decisions, the Brainprint signals,
          Proof of Agency) come from GrayPass&rsquo;s own site and documentation, which
          is the right source for what the product does — but revenue and session
          counts are a different kind of claim, and this page does not repeat them as
          verified. If you are evaluating GrayPass, judge it on the sandbox
          evaluation, not on the growth chart.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Fintech and banking flows</strong> — transfers, payee and payout-account changes, where the cost of a wrong actor is measured in money moved.</li>
          <li><strong>Admin consoles and data exports</strong> — permission grants and customer-data exports, where the wrong actor is a breach, not a bug.</li>
          <li><strong>Products that let AI agents act for users</strong> — the case GrayPass is built for: the account stays the same while the actor changes, and the action needs its own check.</li>
          <li><strong>Not for:</strong> anyone looking for a login replacement — GrayPass sits on top of your identity provider, passkeys and MFA — or anyone who wants a guarantee. Behavioral evidence is probabilistic, and a Brainprint is continuity evidence, not identity proof.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faqs.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2>Sources</h2>
        <ul>
          <li>GrayPass homepage (graypass.com, read 29 November 2026): &ldquo;Login proves who entered&rdquo;; Brainprint definition and FAQ; the four decisions; keep-your-stack positioning; Request Evaluation.</li>
          <li>GrayPass documentation (app.graypass.org/docs, llms-full.txt, read 29 November 2026): integration flow (browser SDK, backend decision, Node SDK proof verification); Proof of Agency binding; action-bound passkey challenges and attributed-reviewer holds; sandbox and shadow evaluation; Node.js 22.17+ requirement; Console.</li>
          <li>MarketsMedia press release, 22 October 2026: Y Combinator Fall 2026; founders Arav Mathur and Aditya Ranjan; post-login assurance; Brainprint signals (typing rhythm, pointer movement, clicking patterns, scrolling); the four decisions; &ldquo;the account can stay the same while the actor changes.&rdquo;</li>
          <li>Product Hunt daily leaderboard, 28 November 2026 (producthunt.com/leaderboard/daily/2026/11/28/all): GrayPass #4, &ldquo;Verify who&rsquo;s in control before agents make sensitive actions.&rdquo;</li>
          <li>Lens (lunartech.ai), November 2026: the $9K to $66K MRR claim is the company&rsquo;s own, unverified; the original post could not be opened; X launch post dated 28 October 2026.</li>
          <li>FastToolHub GrayPass page (fasttoolhub.com/en/terms/graypass, read 29 November 2026): public launch 28 October 2026; 900K+ sessions claimed; new batch of evaluations accepted until 30 November.</li>
          <li>1Password press release, 22 October 2026, and 1Password support, &ldquo;About the security of 1Password for Agents&rdquo;: sign-in without the agent seeing credentials; approval in the 1Password app; partners Muse, Claude Duet, ChatGPT Work, Grok Bot, Town.</li>
          <li>Unconfirmed and deliberately not asserted here: GrayPass pricing (no public pricing page found); the Product Hunt vote count for 28 November 2026; the 900K+ sessions figure beyond the company&rsquo;s own claim.</li>
        </ul>
        <p><em>Data checked: 2026-11-29. Prices and evaluation terms move — re-check graypass.com before paying or integrating.</em></p>

        <h2>Related tools</h2>
        <p>
          If the worry is secrets already sitting where an agent can read them, run
          the{' '}
          <Link href="/claude-code-secret-leak-check">Claude Code secret leak self-check</Link>{' '}
          first — it covers the settings files that have already leaked real keys.
          If the question is how agents remember what they did across sessions, read
          the{' '}
          <Link href="/beacon-agent-memory">Beacon agent memory guide</Link> — a
          local-first memory layer that captures agent activity into traces. And if
          your agents run on Windows 11, read the{' '}
          <Link href="/windows-11-coding-agent-telemetry">Windows 11 coding agent telemetry guide</Link>{' '}
          — the OS itself records which coding agents you run.
        </p>
      </div>
    </div>
  );
}
