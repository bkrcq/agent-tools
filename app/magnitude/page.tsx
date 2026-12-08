import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Magnitude: Run Big Models on Any Hardware',
  description:
    'Magnitude is a free, open-source inference engine that spreads big models across GPU, RAM and NVMe SSD, so they run on the Mac or PC you already own.',
  alternates: { canonical: '/magnitude/' },
};

const faqs = [
  {
    q: 'What is Magnitude?',
    a: 'Magnitude is a free, open-source inference engine (GitHub: magnitudedev/magnitude, written in Rust, Apache 2.0). It spreads a model across your GPU, system RAM and NVMe SSD so large open models run on everyday Macs and PCs — Apple Silicon, NVIDIA, AMD, Intel, or just a CPU. One click connects it to the agent you already use (Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi and Cline), and anything else works through its OpenAI-compatible API. The repository was created on 12 June 2026 and had 11,883 stars and 952 forks by 8 December 2026; its relaunch on 24 November 2026 is what put it on GitHub trending.',
  },
  {
    q: 'How does the three-tier system work?',
    a: 'Most large open models today are ultra-sparse mixture-of-experts models: split into hundreds of small parts called experts, only about 5% of which activate for each token. Magnitude spreads the model into tiers — GPU VRAM holds the shared layers and the most-used experts, system RAM holds the next tier of frequently used experts, and your NVMe SSD holds the rest. On every token, Magnitude predicts and prefetches the upcoming experts up from SSD to RAM to VRAM before the GPU needs them. The hard floor is VRAM: it has to fit at least the active experts for a model. Beyond that, the more experts you can cache in VRAM and RAM, the faster it runs.',
  },
  {
    q: 'What hardware do I need to run Magnitude?',
    a: 'Any Apple Silicon, NVIDIA, AMD or Intel GPU — or nothing but a CPU — on macOS, Linux or Windows, as a desktop app, a headless CLI, or a Docker container. There is no fixed VRAM number in the README: the binding constraint is that VRAM fits the active experts, and a faster NVMe SSD (PCIe 5.0 is named) speeds up anything that spills to disk. Before you download anything, Magnitude profiles your machine and recommends the best models for it, so take the recommendation on the first run.',
  },
  {
    q: 'Which models can I run with Magnitude?',
    a: 'Any GGUF model from Hugging Face in a supported family, including fine-tunes and other people’s quantisations. Magnitude writes optimised kernels for each of the most popular open-weight families, including sparse MoE models that stream from RAM and SSD. The models it recommends, and the supported families, are listed at magnitude.dev/models. Its own benchmark chart covers Qwen 3.8 Flash Next and DeepSeek V4.1 Flash on a Mac mini M5 Pro, an RTX 3090, a DGX Spark and an RTX 5090 — those are the project’s own numbers, so read them as the vendor’s best case.',
  },
  {
    q: 'How do I install Magnitude?',
    a: 'Three routes, same engine. Desktop app: download the installer for your system from magnitude.dev/download — macOS (Apple silicon and Intel), Windows x64, Linux x64 and ARM64 (.deb, .rpm, .pkg.tar.zst) — install it, pick a model, and start chatting. Server or headless: install the CLI only with one curl line on macOS/Linux or one PowerShell line on Windows. Docker: container installs are documented at docs.magnitude.dev. The pitch is that it configures itself for your machine — no flags or manual tuning — and tunes kernels automatically on your actual chip when you download a model.',
  },
  {
    q: 'How do I connect Magnitude to Claude Code or Codex?',
    a: 'One click in the app connects Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi and Cline; anything else points at the local OpenAI-compatible API. That makes the local model a free coding model inside the agent you already use — the same pitch that drove Strata’s growth the day before. Magnitude is built for concurrent agents too: it flexes KV memory and uses shared prefix caches, and shrinks KV memory when sessions go idle so your computer stays responsive between requests.',
  },
  {
    q: 'How is Magnitude different from Strata, Ollama or llama.cpp?',
    a: 'Strata and Magnitude are the same idea from opposite directions. Strata tunes one engine for a handful of big models, loads the model mostly into system RAM, and wraps it in a double-click installer with strata connect. Magnitude takes any GGUF model in a supported family and adds a third tier — the NVMe SSD — plus per-chip kernel auto-tuning and a speculative-decoding drafter paired to each model. Ollama and llama.cpp are general engines: they run almost any model, and you do the choosing, quantising and wiring yourself. If you want maximum model choice, Ollama is still the default. If you want the biggest sparse MoE your machine can hold, with the disk as part of the memory hierarchy, Magnitude is the bet.',
  },
  {
    q: 'What does Magnitude cost?',
    a: 'Nothing. It is 100% free and open source under Apache 2.0, with no token costs, no API keys, and no internet connection needed once a model is downloaded. Prompts, files and models stay on your machine. Your costs are the hardware you already own, the electricity, and the disk space for a model download. Streaming weights from the SSD is strictly read-only, so the project says it causes zero flash wear — it also uses direct uncached reads instead of OS disk swap, so the disk traffic does not fight the rest of the system.',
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
  headline: 'Magnitude: Run Big Models on Any Hardware',
  description:
    'What Magnitude does, how its GPU/RAM/SSD tiers work, which models and hardware it supports, how the one-click install works, and how it compares with Strata, Ollama and llama.cpp — with the speed claims read carefully.',
  author: { '@type': 'Organization', name: 'Agent Tools' },
  publisher: { '@type': 'Organization', name: 'Agent Tools' },
  datePublished: '2026-12-08',
  dateModified: '2026-12-08',
};

export default function Page() {
  return (
    <div className="shell page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJson) }} />
      <p className="eyebrow">Magnitude · 8 Dec 2026</p>
      <h1>Magnitude: Run Big Models on the Mac or PC You Already Own</h1>
      <p className="lead">
        The pitch is a machine anyone can check: a 552-billion-parameter model,
        running on a Mac mini or a gaming PC. Magnitude is a free, open-source
        inference engine that makes that happen by treating your whole machine
        as memory — GPU, RAM and NVMe SSD together. It hit #7 on GitHub&rsquo;s
        daily trending list on 8 December 2026, one day after Strata took #1
        with the same idea at a different layer of the stack. Local models are
        good enough now; the remaining question is how much of your machine
        you are willing to use.
      </p>

      <div className="prose">
        <h2>What Magnitude does</h2>
        <p>
          Big open models used to need a server because they did not fit in a
          graphics card. Most of today&rsquo;s large open models are ultra-sparse
          mixture-of-experts models: split into hundreds of small parts called
          experts, only about 5% of which activate for each token. Magnitude
          turns that sparsity into a memory hierarchy. GPU VRAM holds the
          shared layers and the most-used experts, system RAM holds the next
          tier of frequently used experts, and your NVMe SSD holds the rest —
          and on every token, Magnitude predicts and prefetches the upcoming
          experts up from SSD to RAM to VRAM before the GPU needs them.
        </p>
        <p>
          The engine around that idea is the second half of the pitch. Other
          engines ship one-size-fits-all kernels, because tuning each model
          for each chip by hand would take forever; Magnitude tunes kernels
          automatically on your actual chip when you download a model, and
          pairs each model with its best speculative-decoding drafter. It is
          written in Rust, serves an OpenAI-compatible API locally, and is
          built for concurrent agents — flexing KV memory and shared prefix
          caches across sessions, then shrinking KV memory when sessions go
          idle so the computer stays responsive. The project is
          magnitudedev/magnitude on GitHub, Apache 2.0, created on 12 June
          2026, relaunched on 24 November 2026, and standing at 11,883 stars
          and 952 forks on 8 December 2026.
        </p>

        <h2>How the three tiers work</h2>
        <p>
          The honest way to think about Magnitude is as a cache, not as a
          faster GPU. Every token needs only the experts it activates — for
          DeepSeek V4.1 Flash, 6 of 384 experts per token — so the question is
          how often the expert you need is already sitting in fast memory:
        </p>
        <table>
          <thead>
            <tr><th>Tier</th><th>What lives there</th><th>What it costs you</th></tr>
          </thead>
          <tbody>
            <tr><td>GPU VRAM</td><td>Shared layers and the most-used experts</td><td>Must fit at least the active experts for a model — the hard floor</td></tr>
            <tr><td>System RAM</td><td>The next tier of frequently used experts</td><td>More RAM cached means fewer trips to disk, and faster runs</td></tr>
            <tr><td>NVMe SSD</td><td>Everything else, streamed on demand</td><td>A faster drive (PCIe 5.0 is named) speeds up anything that spills to disk</td></tr>
          </tbody>
        </table>
        <p>
          The prefetch is what makes the third tier usable at all: Magnitude
          predicts which experts the next token will need and moves them up a
          tier before the GPU asks. That is also the limit to keep in mind —
          decode speed is a hit-rate bet, not a disk-speed feature. If the
          experts you need keep missing the cache, the SSD becomes the
          bottleneck no matter how fast it is. Third-party coverage of the
          project makes the same point: past a point, shrinking the model
          wins over tiering it. And streaming is strictly read-only, so the
          project says it causes zero flash wear; it uses direct uncached
          reads instead of OS disk swap, so the disk traffic does not fight
          the rest of the system.
        </p>

        <h2>Which models you can run</h2>
        <p>
          Any GGUF model from Hugging Face in a supported family — including
          fine-tunes and other people&rsquo;s quantisations — with optimised
          kernels written for each of the most popular open-weight families.
          The model catalog and the supported families are at
          magnitude.dev/models, and the app profiles your machine and
          recommends models before you download anything. The two models on
          the project&rsquo;s own benchmark chart are Qwen 3.8 Flash Next and
          DeepSeek V4.1 Flash, measured on a Mac mini M5 Pro, an RTX 3090, a
          DGX Spark and an RTX 5090; full numbers are at
          magnitude.dev/benchmarks.
        </p>
        <p>
          Read those numbers as the vendor&rsquo;s best case. One third-party
          reading of the benchmark page puts DeepSeek V4.1 Flash — 552B total,
          16B active, a 249&nbsp;GB 2-bit file — at 10 to 17 tokens a second on
          an RTX 5090 and 10 on a 48&nbsp;GB Mac mini. The same coverage
          notes the other side: a user on an RTX 5080 with 16&nbsp;GB measured
          decode well below the chart in GitHub issue #269. The project also
          claims over twice Ollama&rsquo;s speed from the kernel tuning and
          prefetching alone. None of this has been independently reproduced
          here — measure it on your own card before deciding it is fast
          enough for your workload.
        </p>

        <h2>What hardware you need</h2>
        <table>
          <thead>
            <tr><th>Hardware</th><th>Notes</th></tr>
          </thead>
          <tbody>
            <tr><td>Apple Silicon</td><td>Any Apple Silicon Mac; unified memory counts as the RAM + VRAM pool</td></tr>
            <tr><td>NVIDIA</td><td>Any NVIDIA GPU; VRAM must fit at least the active experts</td></tr>
            <tr><td>AMD</td><td>Any AMD GPU, per the README</td></tr>
            <tr><td>Intel</td><td>Any Intel GPU, per the README</td></tr>
            <tr><td>CPU only</td><td>No graphics card needed at all — the slowest path, but it works</td></tr>
            <tr><td>Storage</td><td>NVMe SSD; PCIe 5.0 speeds up anything that spills to disk</td></tr>
          </tbody>
        </table>
        <p>
          There is no fixed VRAM number in the README, and that is the point:
          the requirement scales with the model you pick, not the other way
          round. Let the app profile the machine and recommend a model, take
          the recommendation on the first run, and only go bigger once you
          know the smaller model runs well. Model downloads are tens to
          hundreds of gigabytes — the 2-bit DeepSeek V4.1 Flash file alone is
          249&nbsp;GB — so check disk space before you check speed.
        </p>

        <h2>How to install it</h2>
        <ol>
          <li>
            <strong>Desktop app (easiest).</strong> Download the installer for
            your system from magnitude.dev/download — macOS (Apple silicon
            and Intel), Windows x64, Linux x64 and ARM64 (.deb, .rpm,
            .pkg.tar.zst). Install it, pick a model on the first screen, and
            start chatting. On first start the app tunes kernels for your chip.
          </li>
          <li>
            <strong>CLI only (server or headless).</strong> One curl line on
            macOS/Linux (<code>curl -fsSL https://magnitude.dev/install.sh | sh</code>)
            or one PowerShell line on Windows (
            <code>irm https://magnitude.dev/install.ps1 | iex</code>). Same
            engine, no desktop app.
          </li>
          <li>
            <strong>Docker.</strong> Container installs are documented at
            docs.magnitude.dev/installation/docker.
          </li>
        </ol>
        <p>
          Whichever route you take, the first start is the slow one: the model
          download is large, and the kernel tuning happens on your actual chip
          when you download a model. Do not close the window. There are no
          flags or manual tuning to get wrong — the app configures itself for
          your machine — which is the whole appeal, and also the limit: if a
          model family is not supported, there is no knob to turn to make it
          run.
        </p>

        <h2>Connecting your coding tools</h2>
        <p>
          The point of a local model is not the chat window — it is the free
          coding model inside the agent you already use. One click in the app
          connects Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My
          Pi and Cline; anything else that speaks the OpenAI-compatible API
          can point at the local server. That is the use case the
          project&rsquo;s growth came from: a big open model as a $0 model for
          everyday agent work, with your prompts never leaving the machine.
          Magnitude is built for concurrent agents too — flexing KV memory and
          shared prefix caches across sessions — so two agents can share one
          loaded model instead of each paying the load cost.
        </p>

        <h2>Magnitude vs Strata, Ollama, llama.cpp and omlx</h2>
        <p>
          Magnitude is not the only way to run a model locally, and it is
          deliberately not the most general one. The table is the honest
          comparison:
        </p>
        <table>
          <thead>
            <tr><th></th><th>Magnitude</th><th>Strata</th><th>Ollama</th><th>llama.cpp</th><th>omlx</th></tr>
          </thead>
          <tbody>
            <tr><td>Model choice</td><td>Any GGUF in a supported family</td><td>A handful of big models, tuned</td><td>Almost any model</td><td>Almost any model</td><td>Apple Silicon focused (per the 6 Dec daily report)</td></tr>
            <tr><td>Memory trick</td><td>VRAM + RAM + NVMe SSD tiers, expert prefetch</td><td>Model mostly in RAM, hot experts on the card</td><td>Offload to RAM/CPU where supported</td><td>Layer offload to RAM/CPU</td><td>Apple Silicon unified memory</td></tr>
            <tr><td>Setup</td><td>One-click installer / app, self-configuring</td><td>One-click installer / app</td><td>One installer, then you choose</td><td>Build or download, then configure</td><td>Apple Silicon installer</td></tr>
            <tr><td>Hardware</td><td>Apple Silicon, NVIDIA, AMD, Intel, CPU-only</td><td>NVIDIA, AMD, Intel Arc, Apple Silicon</td><td>All major hardware</td><td>All major hardware</td><td>Apple Silicon</td></tr>
            <tr><td>Agent hookup</td><td>One-click connect, OpenAI-compatible API</td><td><code>strata connect</code>, one step</td><td>Point the API at localhost</td><td>Point the server at localhost</td><td>Local API</td></tr>
            <tr><td>Best for</td><td>The biggest sparse MoE your machine can hold</td><td>One big model, minimal setup</td><td>Trying many models quickly</td><td>Maximum control</td><td>Mac-only local inference</td></tr>
          </tbody>
        </table>
        <p>
          The same week Magnitude and Strata topped GitHub trending, the
          local-model wave was the story itself: Strata #1 on 7 December,
          Magnitude #7 on 8 December, with basalt and omlx on the same
          boards. The two are not competitors so much as two answers to the
          same question — how much of the machine you already own can a model
          use. Strata answers with a tuned handful of models and a RAM-first
          design; Magnitude answers with any supported GGUF and the disk as a
          third tier of memory. If your machine has a fast NVMe drive and
          plenty of RAM, Magnitude uses more of it. If you want one model
          with the least thinking, Strata is the shorter path.
        </p>

        <h2>Who should try it</h2>
        <ul>
          <li><strong>You own a Mac or PC with a fast NVMe SSD and plenty of RAM</strong> — that is the exact machine Magnitude was built for, and the install is genuinely short.</li>
          <li><strong>You want a free coding model in Claude Code, Codex or Pi</strong> — the local API turns a big open model into a $0 model for everyday agent work, with nothing leaving your machine.</li>
          <li><strong>You want to try a different model every week</strong> — any supported GGUF works, including fine-tunes and community quantisations, so the catalog is the limit, not the engine.</li>
          <li><strong>Not for:</strong> anyone on a laptop with a slow SATA drive and 8 GB of RAM (the SSD tier will be the bottleneck); anyone who needs a model family Magnitude does not support — it tunes popular families well rather than running everything; or anyone who needs guaranteed speed on a specific card before measuring it themselves.</li>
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
          <li>GitHub, magnitudedev/magnitude (github.com/magnitudedev/magnitude, read 8 December 2026): repository created 12 June 2026, 11,883 stars / 952 forks; Rust, Apache 2.0; the three-tier design (VRAM / RAM / NVMe SSD), expert prefetch, per-chip kernel auto-tuning, speculative-decoding drafter; GGUF from Hugging Face in supported families; one-click connect for Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Oh My Pi and Cline; OpenAI-compatible API; installers and CLI-only commands; zero flash wear, direct uncached reads, KV shrinking when idle; concurrent agents with flexing KV and shared prefix caches.</li>
          <li>Aliteq, &ldquo;Magnitude local AI engine, speeds, VRAM and SSD needs&rdquo; (read 8 December 2026): project dates to June 2026, relaunch 24 November 2026, Tom Greenwald launch post; DeepSeek V4.1 Flash (552B total, 16B active) from a 249 GB 2-bit file at 10 to 17 tokens a second on an RTX 5090 and 10 on a 48 GB Mac mini — the authors&rsquo; runs from magnitude.dev/benchmarks; GitHub issue #269, an RTX 5080 user measuring decode below the chart.</li>
          <li>Kartalio, &ldquo;Magnitude Turns VRAM Into a Cache. Past a Point, Shrinking the Model Wins.&rdquo; (7 December 2026, read 8 December 2026): 9,600 GitHub stars in six months; 0.3.6 three-tier pipeline notes; the ~97% residency arithmetic for decode speed; 2x Ollama speed claim attributed to the project.</li>
          <li>Daily keyword-mining report, 8 December 2026: Magnitude #7 on GitHub daily trending; local inference a two-day running theme (Strata #2, basalt #6, unsloth #8, omlx #9 the same day); competition low (estimate — no direct SERP re-check was done in this run, Google direct reads are blocked by the /sorry wall). GitHub trending placement is the report&rsquo;s reading, not independently re-checked here.</li>
          <li>Unconfirmed and deliberately not asserted here: the 10–17 tokens per second DeepSeek V4.1 Flash figures on any specific card (the project&rsquo;s own benchmarks, not independently reproduced); the &ldquo;over 2x Ollama&rdquo; speed claim (a project claim, via third-party coverage); how smooth the one-click install is on each hardware combination (no independent install test was run for this page); the current release version number (not asserted — check the releases page before downloading).</li>
        </ul>
        <p><em>Data checked: 2026-12-08. Model support and installer versions move fast — re-check github.com/magnitudedev/magnitude before downloading.</em></p>

        <h2>Related tools</h2>
        <p>
          If you want the other answer to the same question — one big model,
          minimal setup — read the{' '}
          <Link href="/strata">Strata guide</Link> — a 125B model on the
          gaming PC you already own, free and open source. If you are
          thinking of switching coding agents entirely, read the{' '}
          <Link href="/claude-code-to-pi">Claude Code to Pi switch guide</Link>{' '}
          first — it covers what you lose when you leave Claude Code behind.
          And if the agent doing the building runs on your own machine
          instead of the cloud, read the{' '}
          <Link href="/nod-by-n8n">Nod by n8n setup guide</Link> — a private
          VM, 200+ connections, and the costs you still pay.
        </p>
      </div>
    </div>
  );
}
