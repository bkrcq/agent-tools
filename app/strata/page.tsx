import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Strata: Run a 125B Model on Any Consumer Hardware',
  description:
    'Strata runs big models like Qwen3.8-Flash-Next (125B) on consumer hardware — NVIDIA, AMD, Intel Arc or Apple Silicon — with a one-click install. Free, open source, no account.',
  alternates: { canonical: '/strata/' },
};

const faqs = [
  {
    q: 'What is Strata?',
    a: 'Strata is a free, open-source local inference engine by Niko Veit (GitHub: Niko1221). It runs large open models — most famously Qwen3.8-Flash-Next, a 125-billion-parameter MoE — on an ordinary gaming PC, with a one-click installer, a desktop app, and a local API that plugs into Claude Code, Codex and OpenCode. Nothing leaves your PC: no account, no cloud, MIT licensed. The repository was created on 24 September 2026 and had 54,100 stars by 7 December 2026.',
  },
  {
    q: 'What hardware do I need to run Strata?',
    a: 'The headline case is a 12 GB graphics card and 32 GB of system RAM: the installer reads your card and RAM and recommends a model size that fits. Supported hardware, per the README: NVIDIA GeForce RTX 20/30/40/50 series, AMD Radeon RX 7700/7800/7900 and RX 9060/9070 (plus AI PRO R9700, and RX 6800/6900 experimentally), Intel Arc on Linux, Apple Silicon M1 or newer, AMD Ryzen AI Max (Strix Halo), and NVIDIA DGX Spark on Linux. Two or three cards can share a model. The model loads mostly into system RAM, so a big card does not help if the PC is short on RAM.',
  },
  {
    q: 'Which models can I run with Strata?',
    a: 'More than one, and the lineup has grown since launch. As of 7 December 2026 the README lists Qwen4-35B-A3B (Strata Compact 11.49 GB for a 12 GiB card, Balanced 22.64 GB for 24 GiB, Ultra 28.08 GB for 32 GiB), Qwen3.8-Flash-Next (125B, in several quantisations from ISTA-DASLab, Unsloth and others), Tencent Hy4-Flash (packs sized for 64/96/128 GiB of RAM), Qwen3.6-35B-A3B and Ornith-1.5-35B-A3B, and Inkling 2 Mini (SQ-20/15/10 packs for 24/16/12 GiB cards). Every Qwen4 pack starts on a 6 GiB card or a Mac with 16 GiB and runs faster with more memory.',
  },
  {
    q: 'How do I install Strata?',
    a: 'Two routes, same engine. Desktop app: download the installer for your system (Windows, Linux or Mac — version 0.2.28 as of 7 December 2026), install it, pick a model, and start chatting; on first start the app downloads the engine for your graphics card. Terminal: install the strata command (curl the install script on Linux/Mac, or run the PowerShell installer on Windows), then run strata launch and follow the prompts. The classic script route — START-HERE.bat on Windows, ./setup.sh on Linux — is still in the repo. Model downloads are tens of gigabytes; pick the pack that matches your card and RAM.',
  },
  {
    q: 'How do I connect Strata to Claude Code or Codex?',
    a: 'Run strata connect and follow the instructions for your tool. Strata serves OpenAI- and Anthropic-compatible APIs locally, and the README lists Claude Code, Codex CLI, OpenCode, oh-my-pi, pi.dev, Hermes Agent and OpenClaw as supported tools. That makes the local model a free coding model inside the agent you already use — the same pitch that drove the project’s growth. There is also a docs/AI_SETUP.md in the repo: paste a prompt into your coding assistant and it checks your hardware and sets Strata up for you.',
  },
  {
    q: 'How is Strata different from Ollama or llama.cpp?',
    a: 'Ollama and llama.cpp are general engines: they run almost any model, and you do the choosing, quantising and wiring yourself. Strata is the opposite bet — it tunes one engine for a handful of big models and wraps it in a double-click installer, a desktop app with chat and live preview, and a one-command connect step for coding agents. If you want maximum model choice, Ollama is still the default. If you want one big model running on the PC you already own with as little setup as possible, Strata is the shortcut. The 50–100+ tokens per second figure quoted for a gaming PC comes from third-party coverage, not the project’s own benchmarks, so treat it as indicative.',
  },
  {
    q: 'What does Strata cost?',
    a: 'Nothing. It is free and open source (MIT), with no account and no subscription. The only money in the project is voluntary: GitHub Sponsors and Buy Me a Coffee links in the README. Your costs are the hardware you already own, the electricity, and the disk space for a model download.',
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
  headline: 'Strata: Run a 125B Model on Any Consumer Hardware',
  description:
    'What Strata does, which models and hardware it supports, how the one-click install works, and how it compares with Ollama and llama.cpp — with the speed claims read carefully.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Strata · 7 Dec 2026</p>
      <h1>Strata: Run a 125B Model on the Gaming PC You Already Own</h1>
      <p className="lead">
        The pitch is a number anyone can check: a 125-billion-parameter model,
        running on a gaming PC with a 12&nbsp;GB graphics card. Strata is a free,
        open-source inference engine that makes that happen — one installer, one
        model download, and a local API that plugs into Claude Code, Codex and
        OpenCode. It topped GitHub&rsquo;s daily trending list on 7 December 2026,
        the same day Hacker News front-paged &ldquo;Local models are good
        enough now&rdquo; (515 points, 406 comments) — the local-model moment,
        arriving all at once.
      </p>

      <div className="prose">
        <h2>What Strata does</h2>
        <p>
          Big open models used to need a server. Qwen3.8-Flash-Next is a 125B
          mixture-of-experts model that activates only about 6B parameters per
          token, which makes it possible — in principle — to run on consumer
          hardware if the engine is tuned for it. Strata is that tuning, plus the
          product around it: its own engine and kernels (built on part of ggml,
          the rest written from scratch, with an adaptive expert cache and KV
          streaming), a desktop app with chat and a live code preview, a terminal
          command with live monitoring of VRAM and speed, and a local API that
          speaks OpenAI- and Anthropic-compatible protocols. The model loads
          mostly into system RAM, with the most-used experts kept on the graphics
          card — which is why the headline requirement is 32&nbsp;GB of RAM
          plus a 12&nbsp;GB card, not a 24&nbsp;GB card alone.
        </p>
        <p>
          The project is one person&rsquo;s work: Niko Veit (GitHub Niko1221),
          built in Slovenia, MIT licensed, funded only by voluntary sponsorships.
          The repository was created on 24 September 2026, collected 13,900 stars
          in its first 12 days, passed 40,000 by 6 November, and stood at 54,100
          stars and 6,223 forks on 7 December 2026. That growth is the story:
          the model was the hottest open model of the autumn, and Strata was
          first to make it a double-click install.
        </p>

        <h2>Which models you can run</h2>
        <p>
          The lineup has grown well past the original single model. As of
          7 December 2026 the README leads with Qwen4-35B-A3B, then
          Qwen3.8-Flash-Next, Tencent Hy4-Flash, Qwen3.6-35B-A3B and Inkling 2
          Mini:
        </p>
        <table>
          <thead>
            <tr><th>Model</th><th>Packs</th><th>What fits</th></tr>
          </thead>
          <tbody>
            <tr><td>Qwen4-35B-A3B</td><td>Compact 11.49 GB, Balanced 22.64 GB, Ultra 28.08 GB</td><td>12 / 24 / 32 GiB graphics cards; starts on 6 GiB or a 16 GiB Mac</td></tr>
            <tr><td>Qwen3.8-Flash-Next (125B)</td><td>ISTA-DASLab quants (Q2_0, IQ2_XS, IQ3_XXS, IQ3_S; Coder IQ1_M), Unsloth, Gyro</td><td>The original headline model; quantisation chosen by card and RAM</td></tr>
            <tr><td>Tencent Hy4-Flash</td><td>SQ-64, SQ-96, SQ-128</td><td>Named for the RAM the pack is made for; 8–16 GiB cards</td></tr>
            <tr><td>Qwen3.6-35B-A3B / Ornith-1.5-35B-A3B</td><td>Unsloth and Ornith quants</td><td>Same architecture and engine path as Qwen3.6-35B-A3B</td></tr>
            <tr><td>Inkling 2 Mini</td><td>SQ-20 (19.37 GB), SQ-15 (14.35 GB), SQ-10 (10.47 GB)</td><td>24 / 16 / 12 GiB cards; a 4 GiB card is enough to start</td></tr>
          </tbody>
        </table>
        <p>
          If you are unsure what fits, the README links a model chooser. The
          practical rule is the same across all five: the installer reads your
          hardware and recommends a size — take the recommendation on the first
          run, and only go bigger once you know the smaller pack runs well.
        </p>

        <h2>What hardware you need</h2>
        <table>
          <thead>
            <tr><th>Hardware</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>NVIDIA GeForce RTX 20 / 30 / 40 / 50 series</td><td>The reference path; 12 GB VRAM or more for the headline models</td></tr>
            <tr><td>AMD Radeon RX 7700 / 7800 / 7900, RX 9060 / 9070, AI PRO R9700</td><td>Full support; RX 6800 / 6900 is experimental</td></tr>
            <tr><td>Intel Arc</td><td>Linux only</td></tr>
            <tr><td>Apple Silicon, M1 or newer</td><td>Unified memory counts as the RAM + VRAM pool</td></tr>
            <tr><td>AMD Ryzen AI Max (Strix Halo)</td><td>Large unified memory, same idea as Apple Silicon</td></tr>
            <tr><td>NVIDIA DGX Spark</td><td>Linux only</td></tr>
          </tbody>
        </table>
        <p>
          Two or three cards can share one model, but Strata never splits a
          model across NVIDIA and AMD cards. The binding constraint is usually
          system RAM, not the card: the model lives in RAM, the card holds the
          hot experts. A 12&nbsp;GB card with 16&nbsp;GB of RAM will struggle
          where the same card with 64&nbsp;GB of RAM runs fine. Check the RAM
          first, the card second.
        </p>

        <h2>How to install it</h2>
        <ol>
          <li>
            <strong>Desktop app (easiest).</strong> Download the installer for
            your system from the releases page — version 0.2.28 as of 7 December
            2026, with separate Windows, Linux and Mac builds. Install it, pick
            a model on the first screen, and start chatting. On first start the
            app downloads the engine for your graphics card.
          </li>
          <li>
            <strong>Terminal.</strong> Install the <code>strata</code> command —
            one curl line on Linux/Mac, one PowerShell line on Windows — then
            run <code>strata launch</code> and follow the prompts to download
            and start a model. The terminal shows live model activity, speed
            and memory while it runs.
          </li>
          <li>
            <strong>Script.</strong> Clone the repo and double-click{' '}
            <code>START-HERE.bat</code> on Windows or run{' '}
            <code>./setup.sh</code> on Linux. The script checks your card and
            RAM, asks a few questions (take the recommended answer at each
            one), and starts the server.
          </li>
        </ol>
        <p>
          Whichever route you take, the first start is the slow one: the model
          download is tens of gigabytes, and loading it can make the PC look
          frozen for one to three minutes. Do not close the window. To add
          another model later, re-run the setup (<code>SETUP.bat</code> on
          Windows, <code>./setup.sh --setup</code> on Linux). To let your
          coding assistant do the setup, paste the prompt in the repo&rsquo;s{' '}
          <code>docs/AI_SETUP.md</code> into Claude Code, Cursor, Codex or
          Copilot and let it check your hardware and install Strata for you.
        </p>

        <h2>Connecting your coding tools</h2>
        <p>
          The point of a local model is not the chat window — it is the free
          coding model inside the agent you already use. Run{' '}
          <code>strata connect</code> and follow the instructions for your
          tool: Claude Code, Codex CLI, OpenCode, oh-my-pi, pi.dev, Hermes
          Agent and OpenClaw are listed as supported, and anything else that
          speaks the OpenAI- or Anthropic-compatible API can point at the
          local server. That is the use case the project&rsquo;s growth came
          from: a 125B model as a $0 coding model, with your prompts never
          leaving the machine.
        </p>

        <h2>Strata vs Ollama, llama.cpp and omlx</h2>
        <p>
          Strata is not the only way to run a model locally, and it is
          deliberately not the most general one. The table is the honest
          comparison:
        </p>
        <table>
          <thead>
            <tr><th></th><th>Strata</th><th>Ollama</th><th>llama.cpp</th><th>omlx</th></tr>
          </thead>
          <tbody>
            <tr><td>Model choice</td><td>A handful of big models, tuned</td><td>Almost any model</td><td>Almost any model</td><td>Apple Silicon focused (per the 6 Dec daily report)</td></tr>
            <tr><td>Setup</td><td>One-click installer / app</td><td>One installer, then you choose</td><td>Build or download, then configure</td><td>Apple Silicon installer</td></tr>
            <tr><td>Hardware</td><td>NVIDIA, AMD, Intel Arc, Apple Silicon</td><td>All major hardware</td><td>All major hardware</td><td>Apple Silicon</td></tr>
            <tr><td>Agent hookup</td><td><code>strata connect</code>, one step</td><td>Point the API at localhost</td><td>Point the server at localhost</td><td>Local API</td></tr>
            <tr><td>Best for</td><td>One big model, minimal setup</td><td>Trying many models quickly</td><td>Maximum control</td><td>Mac-only local inference</td></tr>
          </tbody>
        </table>
        <p>
          The same day Strata topped GitHub trending, basalt — a Blackwell
          local-inference project — sat at #5, aimed at more hardcore
          developers. The two are not competitors so much as two ends of the
          same day&rsquo;s story: local models are good enough now, and the
          remaining question is how much setup you are willing to do. Strata
          is the low-setup end. The 50–100+ tokens per second figure quoted
          for an ordinary gaming PC comes from third-party coverage of the
          project, not from Strata&rsquo;s own published benchmarks — treat it
          as indicative until you measure it on your own card.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>You own a gaming PC with 12 GB VRAM and 32 GB RAM</strong> — that is the exact machine Strata was built for, and the install is genuinely short.</li>
          <li><strong>You want a free coding model in Claude Code or Codex</strong> — the local API turns a 125B model into a $0 model for everyday agent work, with nothing leaving your machine.</li>
          <li><strong>You are on Apple Silicon or Ryzen AI Max</strong> — the unified-memory machines are first-class targets, not an afterthought, and the smaller packs start at 16 GB.</li>
          <li><strong>Not for:</strong> anyone who wants to try a different model every week (Ollama is the better tool for that); anyone on a laptop with 8 GB of RAM and integrated graphics; or anyone who needs a model Strata does not ship — it tunes a handful of models well rather than running everything.</li>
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
          <li>GitHub, Niko1221/Strata (github.com/Niko1221/Strata, read 7 December 2026): repository created 24 September 2026, 54,100 stars / 6,223 forks / 82 releases; version 0.2.28 installers; the five-model lineup with pack sizes; the hardware table; strata launch and strata connect; supported tools; MIT licence; no account needed.</li>
          <li>Stringers, &ldquo;Run a 125B LLM on a 12GB gaming GPU: Strata hit 40k stars in 43 days&rdquo; (read 7 December 2026): 40,493 stars by 6 November 2026; 50–100+ tokens per second on an ordinary gaming PC; author Niko Veit (Niko1221), Slovenia; Qwen3.8-Flash-Next activates about 6B parameters per token; the adaptive expert cache and KV streaming design.</li>
          <li>Neocello, &ldquo;Strata: a 125B model on a gaming PC&rdquo; (read 7 December 2026): 13,900 stars in the first 12 days; the setup-script flow (START-HERE.bat / setup.sh) and the 1–3 minute first-load wait; the RAM-first warning.</li>
          <li>Daily keyword-mining report, 7 December 2026: Strata #1 on GitHub daily trending; basalt #5 the same day; Hacker News #27 &ldquo;Local models are good enough now&rdquo; (515 points, 406 comments); omlx characterised as Apple Silicon focused (6 December report). GitHub trending placement is the report&rsquo;s reading, not independently re-checked here.</li>
          <li>Unconfirmed and deliberately not asserted here: the 50–100+ tokens per second speed figure on any specific card (third-party, not a project benchmark); how smooth the one-click install is on each hardware combination (no independent install test was run for this page); GitHub trending rank beyond the daily report&rsquo;s reading.</li>
        </ul>
        <p><em>Data checked: 2026-12-07. Model packs and installer versions move fast — re-check github.com/Niko1221/Strata before downloading.</em></p>

        <h2>Related tools</h2>
        <p>
          If the agent doing the building runs on your own machine instead of
          the cloud, read the{' '}
          <Link href="/nod-by-n8n">Nod by n8n setup guide</Link> — a private
          VM, 200+ connections, and the costs you still pay. If you want to
          give an AI agent its own computer in the cloud, read the{' '}
          <Link href="/wiro-ai">Wiro AI guide</Link> — a private pod per
          agent, ready-made agents, and plans from $5 a month. And if you are
          thinking of switching coding agents entirely, read the{' '}
          <Link href="/claude-code-to-pi">Claude Code to Pi switch guide</Link>{' '}
          first — it covers what you lose when you leave Claude Code behind.
        </p>
      </div>
    </div>
  );
}
