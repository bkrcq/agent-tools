import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Skillland: Score Agent Skills Before Installing',
  description:
    'Skillland grades 4,462 popular agent skills before you install them: four areas, 58 rules, a free browser validator, npm CLI and GitHub Action. Free, no signup.',
  alternates: { canonical: '/skillland/' },
};

const faqs = [
  {
    q: 'What is Skillland?',
    a: 'Skillland is a free directory and validator for agent skills (SKILL.md) used by Claude Code, Codex and Cursor. It scores 4,462 of the most installed skills and gives each one a grade, a full report across four areas — specification, description, structure and security — and the full skill file. You can also paste your own SKILL.md into a free browser validator that runs the same 58 checks. It launched on Product Hunt on 29 November 2026 and finished #3 Product of the Day, with 179 votes and 23 comments. The maker is Evgenii. There is no signup, and the validator is open source under the MIT licence.',
  },
  {
    q: 'What are the four areas Skillland scores?',
    a: 'Specification: does the SKILL.md follow the Agent Skills specification — frontmatter name and description within limits, name matching the folder, no XML tags, no reserved names. Description: does the description say what the skill does and when to use it, in plain language. Structure: is the body short enough and organised, with steps, examples and references instead of one long wall of text. Security: does the skill contain hardcoded secrets or prompt-injection risks. Each area gets its own grade, and the four roll up into one overall score.',
  },
  {
    q: 'What are the 58 rules?',
    a: 'Fifty-eight checks that Skillland collected from the sources that actually back them up: the Agent Skills specification and the Anthropic, OpenAI and Cursor documentation. Every rule quotes the document it comes from, so a finding links to its source instead of to an opinion. The set changes as the docs change — after the 20 November 2026 snapshot, three rules with no official source were dropped and ten new ones were added. Errors cost 25 points and turn their own area into an F; suggestions cost 2 points each.',
  },
  {
    q: 'How do I check my own skill?',
    a: 'Four ways, all free. Paste your SKILL.md — or upload the whole skill folder — into the validator on skillland.io; it runs in your browser and nothing is uploaded. Run the same checks in your terminal with the npm CLI: skillland check ./my-skill. Add the GitHub Action to your repository: it leaves a note on each finding in your pull request, a summary with area grades, and a failing check when the score drops below the threshold you set. Or let your agent fix the skill for you: npx skills add skillland-io/skills, then /skillland-fix.',
  },
  {
    q: 'Does a high score mean the skill is good?',
    a: 'No — and the maker says so directly. The score shows how well a SKILL.md is written, not whether the skill is good at its job. Skillland’s own blog puts it plainly: a skill can score 100 and still give an agent nothing it did not already know, and a 70 can be the most useful skill on the list. Use the score to catch missing triggers, broken structure and security slips before you install. Judge whether the skill is useful by trying it on a real task.',
  },
  {
    q: 'What did scoring 300 popular skills find?',
    a: 'On 20 November 2026 Skillland scored the 300 most installed skills from the skills.sh leaderboard; 234 of them had a SKILL.md that could be found and scored. The mean was 87.3 and the median 90: 128 scored A, 72 B, 13 C, 2 D and 19 F. The leading warning was description-no-trigger — 88 of the 234 descriptions (38%) never say when to use the skill, which is the field an agent reads first when deciding whether to load it. These numbers are a snapshot from before a rule change (three rules dropped, ten added), so treat them as a picture of the ecosystem on that date, not as current grades.',
  },
  {
    q: 'How is Skillland different from SkillSpector?',
    a: 'They check different things and complement each other. SkillSpector, from NVIDIA, scans skills for security problems. Skillland grades how well a SKILL.md is written — spec compliance, description triggers, structure and security checks included — but its headline is writing quality, not a security verdict. Run Skillland before you install to catch sloppy or incomplete skills, and a security scanner before you trust one with real credentials or file access.',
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
  headline: 'Skillland: Score Agent Skills Before Installing',
  description:
    'What Skillland scores, how the four areas and 58 rules work, the free validator, CLI and GitHub Action, and what the score does — and does not — tell you.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-11-30',
  dateModified: '2026-11-30',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Skillland · 30 Nov 2026</p>
      <h1>Skillland: Score an Agent Skill Before You Install It</h1>
      <p className="lead">
        Agent skills have no strict requirements. A SKILL.md can be anything from a
        tight, well-triggered instruction file to a 900-line dump with no hint of
        when to use it — and your agent decides from the description alone whether
        to load it. Skillland, launched on Product Hunt on 29 November 2026
        (#3 Product of the Day, 179 votes), scores 4,462 of the most installed
        skills before you install them, and lets you run the same 58 checks on your
        own skill for free, in the browser, with nothing uploaded. No signup, and
        the validator is open source under the MIT licence.
      </p>

      <div className="prose">
        <h2>What Skillland does</h2>
        <p>
          The problem Skillland starts from is simple: the Agent Skills
          specification fixes only a few fields, and the rest of the rules are
          scattered across the Anthropic, OpenAI and Cursor documentation, which
          the maker notes changes almost every week. Skillland collected the
          checks that official sources actually back up — 58 rules, each quoting
          the document it comes from — and ran them over the most installed
          skills. Every skill in the directory gets a grade, a full report, and
          its complete SKILL.md file, plus repo and owner pages with a badge you
          can put in your README. The four areas are specification, description,
          structure and security.
        </p>
        <p>
          That directory is the starting point, not the whole product. The same
          checks are available as a free browser validator for your own SKILL.md,
          an npm CLI for your terminal, and a GitHub Action that comments on
          pull requests — so the score can sit in your workflow instead of only
          on a website you visit once.
        </p>

        <h2>The four areas</h2>
        <table>
          <thead>
            <tr><th>Area</th><th>What it checks</th><th>Why it matters</th></tr>
          </thead>
          <tbody>
            <tr><td>Specification</td><td>Frontmatter follows the Agent Skills spec: name 1–64 characters, lowercase letters, digits and single hyphens, equal to the folder name; description 1–1,024 characters, non-empty; no XML tags in either field; name contains neither &ldquo;anthropic&rdquo; nor &ldquo;claude&rdquo;.</td><td>A skill that breaks the spec may fail to install or load at all — the cheapest failure to catch, and the one that caps a score hardest.</td></tr>
            <tr><td>Description</td><td>The description says what the skill does and when to use it, in plain words, without vague filler or first-person claims.</td><td>At startup an agent reads only the name and description — about 100 tokens per skill — and loads the body only when a request matches. A description with no trigger is a skill that never gets used.</td></tr>
            <tr><td>Structure</td><td>The body stays under 500 lines and about 5,000 tokens of loaded instructions, with steps, examples and referenced files instead of one long block; links work, and long bodies split detail into references.</td><td>Long, unstructured skills burn context on every run and get skimmed instead of followed. The structure checks are the difference between a file an agent can use and one it has to wade through.</td></tr>
            <tr><td>Security</td><td>Hardcoded secrets and prompt-injection risks in the skill and its reference files.</td><td>A skill is instructions your agent follows. A token-shaped literal or an injectable instruction inside it is a credential leak or a hijack waiting for the wrong prompt.</td></tr>
          </tbody>
        </table>
        <p>
          Each area gets its own grade. An error costs 25 points and turns its
          own area into an F — one error on its own leaves the skill at a C —
          while suggestions cost 2 points each, moving the score without failing
          it. Before 24 November 2026 any spec error capped a skill at 59
          regardless of everything else; the cap is gone, so a single error no
          longer drags an otherwise good skill to an F.
        </p>

        <h2>The 58 rules, and what the first big run found</h2>
        <p>
          On 20 November 2026 Skillland scored the 300 most installed skills
          from the skills.sh leaderboard and found a SKILL.md it could score for
          234 of them. The mean was 87.3 and the median 90 — most popular skills
          are written well. The grade spread was 128 A, 72 B, 13 C, 2 D and 19 F,
          and every F at the time came from the old error cap: five spec errors
          sat behind all of them, led by XML-style placeholders such as{' '}
          <code>&lt;vendor&gt;</code> in the description (10 skills) and a name
          that did not match its folder (4 skills).
        </p>
        <p>
          The most common warning is the one that matters most for discovery:{' '}
          <code>description-no-trigger</code> — 88 of the 234 descriptions (38%)
          never say when to use the skill. Next came missing steps (82) and
          missing examples (66), both suggestions rather than failures, then
          broken links (34) and deeply nested references (31). The median body
          was 119 lines and about 1,530 tokens, well inside Anthropic&rsquo;s
          500-line and 5,000-token guidance. Read these as a snapshot: the rules
          changed after it — three with no official source were dropped,
          including <code>no-sources</code>, and ten new ones were added — so
          the numbers describe the ecosystem on 20 November, not today&rsquo;s
          grades.
        </p>

        <h2>Four ways to use it</h2>
        <table>
          <thead>
            <tr><th>Way</th><th>How</th><th>Best for</th></tr>
          </thead>
          <tbody>
            <tr><td>Browser validator</td><td>Paste your SKILL.md, or upload the whole skill folder, on skillland.io. It runs in the browser, so nothing leaves your machine, and every finding links to the rule that explains it.</td><td>A one-off check before you publish or install a skill.</td></tr>
            <tr><td>npm CLI</td><td><code>skillland check ./my-skill</code> in your terminal — the same checks, no browser.</td><td>Checking a skill you are writing, or scripting the check.</td></tr>
            <tr><td>GitHub Action</td><td>Add it to your repository. It leaves a note on each finding in your pull request, a summary with area grades, and a failing check when the score drops below the threshold you set.</td><td>Keeping a skill collection or a team&rsquo;s skills above a bar over time.</td></tr>
            <tr><td>/skillland-fix</td><td><code>npx skills add skillland-io/skills</code>, then <code>/skillland-fix</code> — your agent fixes the skill for you.</td><td>Turning a report into edits without hand-fixing every finding.</td></tr>
          </tbody>
        </table>

        <h2>What the score does not measure</h2>
        <p>
          This is the part the maker insists on, and it is the part most likely
          to be misread. The score shows how well a SKILL.md is written, not
          whether the skill is good at its job. The validator checks structure,
          not usefulness. Skillland&rsquo;s own blog is blunt about it: a skill
          can score 100 and still give an agent nothing it did not already know,
          and a 70 can be the most useful skill on the list. Treat a low score
          as a reason to read the skill before installing — a missing trigger,
          a broken link, a secret in a reference file — and treat a high score
          as a reason to try it, not as proof it will help. The score is a
          writing-quality check on the file your agent is about to follow, and
          that is all it claims to be.
        </p>

        <h2>Skillland vs SkillSpector</h2>
        <p>
          The comparison the launch invites is with SkillSpector, NVIDIA&rsquo;s
          skill scanner, which checks skills for security problems. The two
          answer different questions: Skillland grades how well a SKILL.md is
          written — spec compliance, description triggers, structure, and its
          own security checks — while SkillSpector&rsquo;s headline is whether
          the skill is safe to run. They are complementary, not substitutes.
          Run Skillland before you install to catch sloppy or incomplete
          skills; run a security scanner before you trust a skill with real
          credentials, file access, or production systems. Neither replaces
          trying the skill on a real task and watching what it actually does.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Anyone installing skills from a leaderboard</strong> — check the grade before the install, not after the agent starts following bad instructions.</li>
          <li><strong>Skill authors</strong> — the validator is the fastest way to find a missing trigger clause, a name that does not match its folder, or a description over the 1,024-character limit before anyone else trips over it.</li>
          <li><strong>Teams sharing a skill collection</strong> — the GitHub Action turns the score into a gate, so a skill cannot silently regress below the bar you set.</li>
          <li><strong>Not for:</strong> anyone who wants a verdict on whether a skill is useful — the score measures the writing, not the job it does — or a security audit on its own. Pair it with a security scan and a real trial run.</li>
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
          <li>Product Hunt, Skillland launch page (producthunt.com/products/skillland, read 30 November 2026): maker Evgenii; 58 rules, each quoting its source; 4,462 skills scored; four areas; free browser validator, GitHub Action, npm CLI, /skillland-fix; no signup, MIT-licensed validator; &ldquo;the score shows how well a SKILL.md is written, not whether the skill is good at its job&rdquo;; launched 28 November 2026 (published 2026-11-28T11:43:37-08:00).</li>
          <li>Product Hunt launch dashboard (api.hunted.space/dashboard/skillland, read 30 November 2026): Skillland launched on Product Hunt on 29 November 2026, 179 upvotes, 23 comments, #3 Product of the Day.</li>
          <li>Skillland blog, &ldquo;What Scoring the 300 Most Installed Skills Found&rdquo; (skillland.io, read 30 November 2026): 20 November 2026 run, 234 of 300 scored, mean 87.3, median 90, grades A 128 / B 72 / C 13 / D 2 / F 19; five spec errors behind every F; description-no-trigger 88 of 234 (38%); median body 119 lines, about 1,530 tokens; rules changed after the snapshot (three dropped, ten added); error cap removed 24 November 2026 — an error now costs 25 points and turns its area F; &ldquo;a skill can score 100 and still give an agent nothing it did not already know, and a 70 can be the most useful skill on the list.&rdquo;</li>
          <li>Skillland blog, &ldquo;How to Write a SKILL.md That Triggers&rdquo; (skillland.io, read 30 November 2026): frontmatter limits (name 1–64 characters, description 1–1,024 characters); the Claude API&rsquo;s XML-tag and reserved-name rules; the 500-line and 5,000-token guidance; the validator runs in the browser and nothing leaves the machine; suggestions cost 2 points each.</li>
          <li>Skillland homepage (skillland.io, read 30 November 2026): directory of scored skills with install counts and install commands.</li>
          <li>Daily keyword report, 30 November 2026: Skillland as Top1 (Product Hunt 29 November #3, 179 votes, 23 comments; competition low, estimated); SkillSpector characterised as NVIDIA&rsquo;s security scanner, complementary to Skillland&rsquo;s writing-quality grading.</li>
          <li>Unconfirmed and deliberately not asserted here: current grade distribution (the 300-skill numbers are a 20 November snapshot and the rules have changed since); SkillSpector&rsquo;s current checks beyond the security-scanning characterisation in the daily report; the Product Hunt vote count beyond the launch dashboard figure quoted above.</li>
        </ul>
        <p><em>Data checked: 2026-11-30. Competition is an estimate — Google direct search is blocked by a bot-check wall, so no direct SERP re-check was done for this page. Re-check skillland.io before installing or integrating.</em></p>

        <h2>Related tools</h2>
        <p>
          If you are writing the instruction file itself, start with the{' '}
          <Link href="/agents-md-guide">AGENTS.md guide</Link> and run the{' '}
          <Link href="/agents-md-validator">AGENTS.md validator</Link> — it
          checks whether your file covers purpose, setup, tests, structure,
          style, commits and safety rules. If you want the same audit-then-fix
          pattern applied to a whole codebase, read the{' '}
          <Link href="/modern-web-guidance">Modern Web Guidance 1.0 guide</Link> —
          the strongest model audits, a cheap model executes. And if the worry is
          secrets already sitting where an agent can read them, run the{' '}
          <Link href="/claude-code-secret-leak-check">Claude Code secret leak self-check</Link>{' '}
          first — it covers the settings files that have already leaked real keys.
        </p>
      </div>
    </div>
  );
}
