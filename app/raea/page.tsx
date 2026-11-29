import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Raea: Free AI Video and Game Engine for Coding Agents',
  description:
    'Raea turns a prompt into a video, 3D scene or game written as React and TypeScript, rendered on your own GPU. Free with no account; Pro is $15 a month.',
  alternates: { canonical: '/raea/' },
};

const faqs = [
  {
    q: 'What is raea?',
    a: 'Raea is the Render Anything Engine: a free AI video and game engine for coding agents. You tell your AI what to make, and it writes the work as React and TypeScript — videos, motion graphics, 3D scenes and games — which raea renders on your own GPU instead of screenshotting a browser. The engine is Rust and Bevy, and it runs on macOS, Linux and Windows. The repository was created on 18 October 2026 and passed 5,400 stars within six weeks, reaching 5,460 stars on 29 November 2026.',
  },
  {
    q: 'How do I install raea?',
    a: 'On macOS or Linux, run curl -fsSL https://raea.io/install | sh. The installer puts the raea command under ~/.raea, links it into ~/.local/bin, and adds raea’s agent skills to ~/.claude/skills so Claude Code — or any agent that reads that folder — knows how to write, render and check raea work. Run the installer again to update. On Windows 10 or 11, run irm https://raea.io/install.ps1 | iex in PowerShell; raea needs a DirectX 12 or Vulkan GPU driver, and the installer bundles the Visual C++ runtime, FFmpeg and uv. The engine is free and needs no account. You can also download the desktop app from raea.io for Mac, Windows or Linux.',
  },
  {
    q: 'How do I make my first video with raea?',
    a: 'Write a composition — a React component that draws one frame for a given moment — then render it: raea render hello.tsx -o hello.mp4. The README’s hello example is a 90-frame, 1920×1080, 30 fps composition, and it says those 90 frames render in about a second on an Apple Silicon Mac. The same file can play live as a game with raea play, render a single frame for an agent to inspect with -o frame.png --frame 45, or be checked against a quality floor with raea check hello.mp4. raea init starts a project, and raea --help lists every verb.',
  },
  {
    q: 'What can raea make?',
    a: 'Four kinds of output. Video and motion graphics: layout, text, Tailwind, SVG and animation, composited on the GPU and hardware-encoded where the machine supports it; raea cut trims footage by what is said in it, and raea check catches clipped text, low contrast, unsafe areas, freezes and loudness problems before anyone watches. Games: input, physics, sound and 3D, played live with raea play and exported as a standalone program with raea export-game. 3D: scenes in TypeScript drawn by Bevy 0.20 — cameras, lights, materials, glTF models, Gaussian splats — plus React Three Fiber scenes and plain three.js pages. Sound: one mixer for live play and offline render, with local models for foley and instrument notes.',
  },
  {
    q: 'How does raea work with my coding agent?',
    a: 'That is the point of the tool. Everything raea draws stays queryable as data, so an agent can render a frame, look at it, and fix what is wrong without a person in the loop. The installer adds the raea agent skill to ~/.claude/skills, and raea skills install --agent NAME adds it to other agents. There is also a Claude plugin (raea skill plus two hooks) installable with /plugin install raea --marketplace shinyobjectz/raea-skills. In the terminal, raea guide prints the quality floor every edit is held to plus craft guides for pitches, explainers, stories, games, motion, music and layout; raea context PROJECT says what to read before working on a project; and raea bug sends a bug report to raea’s server with words only — paths, emails and keys are stripped before it goes, and --dry-run prints what would go.',
  },
  {
    q: 'How much does raea cost?',
    a: 'The engine and the desktop app are free — $0 forever, no account, renders on your own computer, no per-render fees, and you bring your own AI: Claude, ChatGPT, Kimi or a local model. Pro is $15 a month at the founding-member price (planned price $25; founding members keep $15 while the subscription stays active): 250 GB synced with every version kept, search across every take, frame and file, review links clients can comment on without an account, publishing to YouTube, LinkedIn, Bluesky, Discord, Slack, TikTok, Instagram, Facebook, Threads and X, Git LFS sync, two computers, and about 8,000 frames checked or 1,000 references looked up a month. Studio is $99 a month founding (planned $149): 1 TB synced, content intelligence, about 80,000 frames a month, 300 minutes a month of voice ideation, ten computers. Team (raea cloud) puts up to five people on one plan and lets a team write down once how it makes a video so agents follow it on every project.',
  },
  {
    q: 'Is raea open source?',
    a: 'Not in the Apache or MIT sense. Raea is under the Functional Source License 1.1 with an Apache 2.0 future licence (FSL-1.1-ALv2): you can use it, change it, build on it and pass it on for anything except a product that competes with raea, and each version becomes Apache-2.0 two years after its release. Third-party parts keep their own licences. Two related facts from the README: raea sends nothing on its own — no telemetry, crash reports or update checks — and RAEA_OFFLINE=1 refuses all network use.',
  },
  {
    q: 'Is raea the clothing brand, or the other RAEA?',
    a: 'No — and the name is genuinely ambiguous, which is why the first paragraph of this page spells out Render Anything Engine. A Google search for “raea” also surfaces RAEA the clothing brand, the Retired Art Educators Alliance, a baby-name page and a laser amplifier. If you are looking for the video engine, the sites are raea.io and github.com/shinyobjectz/raea.',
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
  headline: 'Raea: Free AI Video and Game Engine for Coding Agents',
  description:
    'What raea (Render Anything Engine) is, how to install it, how to render your first video, what it can make, how it works with a coding agent, what it costs, and the licence — plus where the speed claim comes from.',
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
      <p className="eyebrow">Raea · 29 Nov 2026</p>
      <h1>Raea: Tell Your AI What to Make, Render It on Your GPU</h1>
      <p className="lead">
        Raea is the Render Anything Engine: a free AI video and game engine for
        coding agents. You describe what you want in a prompt, your own AI —
        Claude, ChatGPT, Kimi or a local model — writes it as React and
        TypeScript, and raea renders it on your own GPU instead of screenshotting
        a browser. Videos, motion graphics, 3D scenes and games all come out of
        the same pipeline, the engine costs nothing, and it needs no account.
        The repository was created on 18 October 2026 and passed 5,400 stars
        within six weeks. The catch, stated up front in its own README: the app
        is experimental and unstable for now, especially on Linux and Windows.
      </p>

      <div className="prose">
        <h2>What raea is</h2>
        <p>
          The pitch is a loop, not a timeline. Every change you ask an agent for
          ends in a render you wait for, so the engine that renders faster gives
          the agent more revisions in the same hour. Raea draws each frame on the
          GPU in its own engine — Rust and Bevy, with the composition written in
          React and TypeScript, the code your AI already writes — rather than
          opening a browser and screenshotting it. That is the whole product
          idea: the render step stops being the bottleneck in an agent workflow,
          and the agent can look at the frame it just made and fix it without a
          person in the loop, because everything raea draws stays queryable as
          data.
        </p>
        <p>
          The desktop app is where the loop happens for people. You ask in a
          chat; your AI writes the raea code and renders it; what it makes lands
          in the project&rsquo;s feed, where you watch it, scrub it, mark it up and
          send it back with notes. The current version, 0.1.6, adds a Review tab
          (every comment reaches the agent, export in one window) and a lighter
          runtime (the window gives back memory it has finished with and rests
          when nothing changes, 34% less CPU at rest). Earlier 0.1.x releases
          added a chat-first layout with a <code>/goal</code> command to keep an
          agent going until a condition you set holds, a CapCut-style timeline
          you edit by hand, 3D scenes you walk around in and pin comments to,
          and an Index that makes folders, drives and Apple Photos searchable by
          what is in them — 10,000 pictures searchable in under a minute on an
          M5 Pro, according to the README.
        </p>

        <h2>Install in one command</h2>
        <p>
          On macOS or Linux:
        </p>
        <pre>{`curl -fsSL https://raea.io/install | sh`}</pre>
        <p>
          The installer puts the <code>raea</code> command under{' '}
          <code>~/.raea</code>, links it into <code>~/.local/bin</code>, and adds
          raea&rsquo;s agent skills to <code>~/.claude/skills</code>, so Claude Code —
          or any agent that reads that folder — knows how to write, render and
          check raea work. Run it again to update. Tarballs and checksums are on
          the releases page, and Linux release builds also package an x86_64
          AppImage of the engine command.
        </p>
        <p>
          On Windows 10 or 11, in PowerShell:
        </p>
        <pre>{`irm https://raea.io/install.ps1 | iex`}</pre>
        <p>
          It does the same under <code>~\.raea</code> and adds raea to your PATH.
          Raea needs a DirectX 12 or Vulkan GPU driver; the Visual C++ runtime,
          FFmpeg and uv come in its <code>bin\</code> folder. Or skip the terminal
          and download the desktop app from raea.io for Mac, Windows or Linux —
          on the Mac it updates itself, and a 5:50 tutorial video walks through
          the app.
        </p>

        <h2>Your first render</h2>
        <p>
          A composition is a React component that draws a frame for a given
          moment. The README&rsquo;s hello example:
        </p>
        <pre>{`import { AbsoluteFill, Composition, interpolate, registerRoot, useCurrentFrame } from "raea";

function Hello() {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#000", color: "#fff", fontSize: 120, opacity: interpolate(f, [0, 20], [0, 1]) }}>Hello</AbsoluteFill>;
}

registerRoot(() => <Composition id="hello" component={Hello} width={1920} height={1080} fps={30} durationInFrames={90} />);`}</pre>
        <pre>{`raea render hello.tsx -o hello.mp4`}</pre>
        <p>
          The README says those 90 frames render in about a second on an Apple
          Silicon Mac. The same file can play live as a game (<code>raea play</code>),
          render one frame for an agent to look at (
          <code>-o frame.png --frame 45</code>), or be checked against a quality
          floor (<code>raea check hello.mp4</code>). <code>raea init</code> starts
          a project, and <code>raea --help</code> lists every verb.
        </p>

        <h2>What it can make</h2>
        <table>
          <thead>
            <tr><th>Output</th><th>What raea does</th><th>Commands to know</th></tr>
          </thead>
          <tbody>
            <tr><td>Video and motion graphics</td><td>Layout, text, Tailwind, SVG and animation, composited on the GPU and hardware-encoded where the machine supports it</td><td><code>raea render</code>, <code>raea cut</code>, <code>raea check</code></td></tr>
            <tr><td>Games</td><td>Input, physics, sound and 3D, played live and exported as a program of their own</td><td><code>raea play</code>, <code>raea export-game</code></td></tr>
            <tr><td>3D</td><td>Scenes in TypeScript drawn by Bevy 0.20: cameras, lights, materials, glTF models, Gaussian splats; React Three Fiber scenes and plain three.js pages run as written</td><td>Inside <code>&lt;R3F&gt;</code> or <code>&lt;Three program&gt;</code></td></tr>
            <tr><td>Sound</td><td>One mixer for live play and offline render, instruments and effects, local models for foley and instrument notes</td><td><code>raea sao</code>, <code>raea tokensynth</code></td></tr>
          </tbody>
        </table>
        <p>
          Two verbs deserve a second look. <code>raea cut</code> trims footage by
          what is said in it, and <code>raea check</code> catches clipped text, low
          contrast, unsafe areas, freezes and loudness problems before anyone
          watches — the kind of quality gate an agent loop needs, because the
          agent is the one watching the output. Films, music videos, a tutorial
          and a game made with raea are on media.raea.io, and six of them ship
          their source in the raea-films repository under Apache-2.0, to read,
          render and take apart.
        </p>

        <h2>Built for agents, not just used by them</h2>
        <p>
          Most video tools treat the AI as a prompt box in front of a fixed
          pipeline. Raea treats the agent as the operator: the skill files live
          in the raea-skills repository, pinned into the main repo as a{' '}
          <code>skills/</code> submodule, and the installer drops them into{' '}
          <code>~/.claude/skills</code> so the agent knows how to write, render
          and check raea compositions, 3D and games included. <code>raea skills
          install --agent NAME</code> adds them to other agents, and the Claude
          plugin adds the skill plus two hooks — a quick check after a composition
          is saved, and media shown in the raea app.
        </p>
        <p>
          The terminal verbs complete the loop: <code>raea guide</code> prints the
          quality floor every edit is held to, plus craft guides for pitches,
          explainers, stories, games, motion, music and layout;{' '}
          <code>raea context PROJECT</code> says what to read before working on a
          project; and when an agent finds a bug in raea itself,{' '}
          <code>raea bug TITLE --text TEXT</code> sends it to raea&rsquo;s server with
          words only — paths, emails and keys are stripped before it goes, and{' '}
          <code>--dry-run</code> prints what would go.
        </p>

        <h2>Raea vs Remotion vs HyperFrames</h2>
        <p>
          The comparison raea invites is with Remotion and HyperFrames, and it
          runs the same benchmark on its own homepage: the same six React scenes
          (MIT-licensed snapcn components, 720p, 30 fps) rendered to mp4 by each
          tool with its defaults on one M5 Pro Mac in November 2026, median of
          three runs — with raea fastest. Treat that as the vendor&rsquo;s own
          benchmark, not an independent test: one machine, six scenes, defaults
          only, and the scenes are React components, which is raea&rsquo;s home turf.
          An independent comparison, Revid.ai&rsquo;s &ldquo;raea vs Remotion vs
          HyperFrames: Setup, GPU, ...&rdquo;, already ranks in Google&rsquo;s top 20 for
          the term.
        </p>
        <p>
          The architectural difference is real and worth stating plainly. Raea
          renders in its own GPU engine; Remotion renders React video through a
          headless browser, which is exactly the step raea says it skips. That
          makes raea faster at the render step on paper — and it also makes raea
          the younger, rougher tool: Remotion is a mature library with years of
          production use, while raea&rsquo;s own README warns the app is unstable,
          especially on Linux and Windows. If the render step is your bottleneck
          and you write React anyway, raea is worth a trial; if you need a
          battle-tested pipeline this week, the boring choice is still Remotion.
        </p>

        <h2>Pricing</h2>
        <table>
          <thead>
            <tr><th>Plan</th><th>Price</th><th>What you get</th></tr>
          </thead>
          <tbody>
            <tr><td>Free</td><td>$0 forever</td><td>Engine and desktop app, renders on your own computer, no per-render fees, no account; bring your own AI (Claude, ChatGPT, Kimi or a local model)</td></tr>
            <tr><td>Pro</td><td>$15 a month founding (planned $25)</td><td>Everything in Free, plus 250 GB synced with every version kept, search across every take, frame and file, review links, publishing to YouTube, LinkedIn, Bluesky, Discord, Slack, TikTok, Instagram, Facebook, Threads and X, Git LFS sync, two computers, about 8,000 frames checked or 1,000 references looked up a month, mobile app when it launches</td></tr>
            <tr><td>Studio</td><td>$99 a month founding (planned $149)</td><td>Everything in Pro, plus 1 TB synced, content intelligence (references found on TikTok, Instagram, YouTube and the ad libraries), about 80,000 frames a month, 300 minutes a month of voice ideation, ten computers</td></tr>
            <tr><td>Team (raea cloud)</td><td>Not listed on the pricing page</td><td>Up to five people on one plan; write down once how the team makes a video and agents follow it on every project, for every brand</td></tr>
          </tbody>
        </table>
        <p>
          Founding-member prices stay while the subscription stays active,
          whatever later joiners pay. The free tier is the honest one here: the
          engine, the app and every local render cost nothing, and the paid tiers
          buy sync, search, publishing and checks — not the ability to render.
        </p>

        <h2>What to watch out for</h2>
        <ul>
          <li><strong>The licence is not open source in the usual sense.</strong> FSL-1.1-ALv2 lets you use, change and build on raea for anything except a product that competes with raea; each version turns Apache-2.0 two years after release. If you plan to ship a competing render product on top of it, read the licence first.</li>
          <li><strong>It is unstable, by its own account.</strong> Raea releases experimentally and often, the newest release is always on the releases page, and the README says to expect rough edges, especially on Linux and Windows — and to report what you hit, from your agent with <code>raea bug</code>.</li>
          <li><strong>The speed claim is the vendor&rsquo;s own.</strong> Six scenes, one M5 Pro Mac, defaults, median of three runs. It is a fair description of raea&rsquo;s home turf, not a benchmark of your workload. Try your own scenes before believing it.</li>
          <li><strong>Building from source is a real project.</strong> Rust, bun and CMake, plus ALSA, fontconfig, udev, Vulkan and NASM on Linux — and the default build adds one hosted service (Content Credentials signed by raea&rsquo;s server) that is not in the repository. <code>--no-default-features</code> builds the public engine as the releases are. Most people should take the installer, not the source.</li>
          <li><strong>Privacy is a genuine plus.</strong> Raea sends nothing on its own — no telemetry, crash reports or update checks. What reaches the network is what you ask for, and <code>RAEA_OFFLINE=1</code> refuses all of it.</li>
        </ul>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>Developers whose agent already writes React</strong> — the composition model is the code your AI already writes, and the skill files teach the agent the workflow.</li>
          <li><strong>Anyone rendering video in an agent loop</strong> — where every revision waits on a render, and the render step is the bottleneck.</li>
          <li><strong>Indie game and 3D experimenters</strong> — <code>raea play</code> plus <code>raea export-game</code> makes a playable game out of a TypeScript scene, with the source of six example projects to take apart.</li>
          <li><strong>Not for:</strong> anyone who needs a stable production pipeline this week — the README&rsquo;s own warning applies — or anyone building a competing render product on the FSL licence.</li>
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
          <li>raea.io homepage (raea.io, read 29 November 2026): &ldquo;the free AI video and game engine for coding agents&rdquo;; GPU rendering instead of screenshotting a browser; six-scene benchmark (M5 Pro Mac, November 2026, median of three runs); Free $0, Pro $15 founding / $25 planned, Studio $99 founding / $149 planned; raea cloud for teams.</li>
          <li>raea README (github.com/shinyobjectz/raea, read 29 November 2026): repository created 18 October 2026; 5,460 stars, 433 forks, 22 releases; install commands for macOS/Linux and Windows; hello composition and <code>raea render</code> / <code>raea play</code> / <code>raea check</code>; 0.1.3–0.1.6 app features; agent skills, Claude plugin, <code>raea guide</code> / <code>raea context</code> / <code>raea bug</code>; FSL-1.1-ALv2 licence; no telemetry, <code>RAEA_OFFLINE=1</code>.</li>
          <li>Google SERP check, 28 November 2026 (google.com, real top 20 read): official pages hold the top 3 (raea.io, GitHub, raea.io/docs); no independent step-by-step guide in the top 20; Revid.ai comparison at #16; the rest is release news, tool listings, and unrelated homonyms (clothing brand, Retired Art Educators Alliance, baby name, laser amplifier).</li>
          <li>Revid.ai, &ldquo;raea vs Remotion vs HyperFrames: Setup, GPU, ...&rdquo;: the closest existing comparison; its numbers are not repeated here.</li>
          <li>Unconfirmed and deliberately not asserted here: raea&rsquo;s monthly search volume (no paid keyword data); Team pricing (not listed on the pricing page); any render speed on hardware other than the vendor&rsquo;s M5 Pro Mac.</li>
        </ul>
        <p><em>Data checked: 2026-11-29. Prices and release details move — re-check raea.io before paying or installing.</em></p>

        <h2>Related tools</h2>
        <p>
          If your agent writes React and you want it to follow modern web
          patterns while it does, read the{' '}
          <Link href="/modern-web-guidance">Modern Web Guidance 1.0 install and audit guide</Link>{' '}
          — 1.0 adds a codebase audit. If the question is how agents remember
          what they did across sessions, read the{' '}
          <Link href="/beacon-agent-memory">Beacon agent memory guide</Link> — a
          local-first memory layer that captures agent activity into traces. And
          if you want to know what all that agent rendering costs in tokens, use
          the{' '}
          <Link href="/claude-code-agent-summary-cost">agent_summary cost calculator</Link>{' '}
          first — background agents can quietly burn through a budget.
        </p>
      </div>
    </div>
  );
}
